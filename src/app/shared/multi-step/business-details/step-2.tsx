'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, SubmitHandler, Controller } from 'react-hook-form';
import FormSummary from '@/app/shared/multi-step/business-details/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/business-details';
import { Input, Button, Loader } from 'rizzui';
import { z } from 'zod';
import {
  BusinessInfoInput,
  useGetMyIntakeQuery,
  useUpdateBusinessInfoMutation,
  DocumentName,
} from '@/graphql/generated';
import UploadZone from '@core/ui/file-upload/upload-zone';

// -----------------
// Zod Schema
// -----------------
const shareholderSchema = z.object({
  firstName: z.string().min(1, 'First Name is required'),
  lastName: z.string().min(1, 'Last Name is required'),
  shares: z
    .number({ invalid_type_error: 'Percent is required' })
    .min(0, 'Shares cannot be negative')
    .max(100, 'Cannot exceed 100'),
  documents: z
    .array(
      z.object({
        name: z.nativeEnum(DocumentName),
        url: z.string().url(),
      })
    )
    .optional(),
});

const stepTwoSchema = z.object({
  shareholders: z.array(shareholderSchema).min(1, 'At least one shareholder is required'),
});

type StepTwoSchema = z.infer<typeof stepTwoSchema>;

// -----------------
// Component
// -----------------
export default function StepTwo() {
  const { gotoNextStep, gotoPrevStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updateBusinessInfo] = useUpdateBusinessInfoMutation();

  // -----------------
  // Local state for shareholder documents
  // -----------------
  const [shareholderDocs, setShareholderDocs] = useState<
    Record<number, { name: DocumentName; url: string }[]>
  >({});

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm<StepTwoSchema>({
    resolver: zodResolver(stepTwoSchema),
    defaultValues: { shareholders: [] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'shareholders' });

  // -----------------
  // Initialize form and local document state
  // -----------------
  useEffect(() => {
  if (data?.getMyIntake?.shareholders?.length) {
    // Map form values for RHF
    const mapped = data.getMyIntake.shareholders.map((s, i) => ({
      firstName: s.firstName ?? '',
      lastName: s.lastName ?? '',
      shares: s.shares ?? 0,
      documents: shareholderDocs[i] ?? s.documents ?? [], // <- keep existing local docs
    }));

    // Initialize local documents state if empty
    const docsState: typeof shareholderDocs = {};
    data.getMyIntake.shareholders.forEach((s, i) => {
      docsState[i] = shareholderDocs[i] ?? (s.documents ?? []).map((d) => ({ name: d.name!, url: d.url! }));
    });
    setShareholderDocs(docsState);

    reset({ shareholders: mapped });
  } else if (!fields.length) {
    append({ firstName: '', lastName: '', shares: 0, documents: [] });
  }
}, [data, reset, append]);

  // -----------------
  // Handle submit
  // -----------------
  const onSubmit: SubmitHandler<StepTwoSchema> = async (values) => {
    setLoading(true);
    try {
      const payload: BusinessInfoInput = {
        ...formData,
        shareholders: values.shareholders.map((s, i) => ({
          firstName: s.firstName,
          lastName: s.lastName,
          shares: s.shares,
          documents: shareholderDocs[i] || [],
        })),
      };

      await updateBusinessInfo({
        variables: { input: payload },
        refetchQueries: ['GetMyIntake'],
      });

      setFormData((prev) => ({ ...prev, shareholders: payload.shareholders }));
      gotoNextStep();
    } catch (err) {
      console.error('Error updating shareholders:', err);
    } finally {
      setLoading(false);
    }
  };

  // -----------------
  // Handle document upload
  // -----------------
  const handleUploadComplete = async (
    index: number,
    uploadedFiles: { name: DocumentName; url: string }[],
    docName: DocumentName
  ) => {
    const existing = shareholderDocs[index] || [];
    const updated = [
  ...existing.filter(d => d.name !== docName),
  ...uploadedFiles.map(f => ({
    name: f.name,
    url: f.url,
  })), // make sure __typename is not included
];
    setShareholderDocs((prev) => ({ ...prev, [index]: updated }));

    // Persist to backend
    const cleanShareholders = getValues('shareholders').map((s, i) => ({
      ...s,
      documents: updated,
    }));

    try {
      await updateBusinessInfo({
        variables: { input: { ...formData, shareholders: cleanShareholders } },
        refetchQueries: ['GetMyIntake'],
      });
      setFormData((prev) => ({ ...prev, shareholders: cleanShareholders }));
    } catch (err) {
      console.error('Error persisting document upload:', err);
    }
  };

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Shareholders List"
          description="Add shareholders with their percentage of shares owned."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          {fields.map((field, index) => {
            const docs = shareholderDocs[index] || [];

            return (
              <div key={field.id} className="grid gap-4 border-b border-gray-200 pb-4">
                <Input
                  label="First Name"
                  {...register(`shareholders.${index}.firstName` as const)}
                  error={errors.shareholders?.[index]?.firstName?.message}
                />
                <Input
                  label="Last Name"
                  {...register(`shareholders.${index}.lastName` as const)}
                  error={errors.shareholders?.[index]?.lastName?.message}
                />
                <Input
                  label="Percent of Shares Owned"
                  type="number"
                  {...register(`shareholders.${index}.shares` as const, { valueAsNumber: true })}
                  error={errors.shareholders?.[index]?.shares?.message}
                />

                {/* Display uploaded documents */}
                {docs.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium">Uploaded Documents:</p>
                    {docs.map((doc, dIndex) => (
                      <a
                        key={dIndex}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {doc.name} – View file
                      </a>
                    ))}
                  </div>
                )}

                {/* Passport Upload */}
                <Controller
                  control={control}
                  name={`shareholders.${index}.documents`}
                  render={() => (
                    <UploadZone
                      name=""
                      label="Upload Passport"
                      onUploadComplete={(files) =>
                        handleUploadComplete(
                          index,
                          files.map((f) => ({
                            name: DocumentName.ValidPassportShareholder,
                            url: f.url,
                          })),
                          DocumentName.ValidPassportShareholder
                        )
                      }
                      getValues={getValues}
                      setValue={setValue}
                    />
                  )}
                />

                {/* Drivers License Upload */}
                <Controller
                  control={control}
                  name={`shareholders.${index}.documents`}
                  render={() => (
                    <UploadZone
                      name=""
                      label="Upload Driver&apos;s License"
                      onUploadComplete={(files) =>
                        handleUploadComplete(
                          index,
                          files.map((f) => ({ name: DocumentName.ValidLicense, url: f.url })),
                          DocumentName.ValidLicense
                        )
                      }
                      getValues={getValues}
                      setValue={setValue}
                    />
                  )}
                />

                <Button
                  type="button"
                  variant="outline"
                  rounded="pill"
                  className="mt-2 text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
                  onClick={() => remove(index)}
                >
                  Remove
                </Button>
              </div>
            );
          })}

          <Button
            type="button"
            onClick={() => append({ firstName: '', lastName: '', shares: 0, documents: [] })}
            rounded="pill"
            variant="outline"
            className="mt-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            Add Shareholder
          </Button>

          <div className="mt-4 flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={gotoPrevStep}
              className="rounded px-4 py-2 border-gray-400 text-gray-700 hover:bg-gray-200"
            >
              Previous
            </Button>
            <Button
              type="submit"
              rounded="pill"
              className="bg-black px-4 py-2 text-white hover:bg-gray-800"
              disabled={loading}
            >
              {loading ? <Loader size="sm" className="text-white" /> : 'Next'}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm, useFieldArray, Control, Controller } from 'react-hook-form';
import { getSession } from 'next-auth/react';

import FormSummary from '@/app/shared/multi-step/non-tax-debt-schedule-intake/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/non-tax-debt-schedule-intake';
import { Input, Loader, Button } from 'rizzui';
import { z } from 'zod';

import {
  DebtInfoInput,
  NonTaxDebtInput,
  ContactInput,
  useGetMyIntakeQuery,
  useUpdateDebtInfoMutation,
  DocumentInput,
  DocumentName,
} from '@/graphql/generated';

import UploadZone from '@core/ui/file-upload/upload-zone';

// -----------------------
// Zod Schemas
// -----------------------
const contactSchema = z.object({
  name: z.string().min(1, 'Contact name is required'),
  phone: z.string().min(1, 'Phone is required'),
  email: z.string().email('Invalid email'),
});

const documentSchema = z.object({
  name: z.nativeEnum(DocumentName),
  url: z.string().url(),
});

const nonTaxDebtSchema = z.object({
  creditorName: z.string().min(1, 'Creditor name is required'),
  creditorAddress: z.string().min(1, 'Creditor address is required'),
  amountOwed: z.number().positive('Amount must be greater than 0'),
  description: z.string().min(1, 'Description is required'),
  documents: z.array(documentSchema).optional(),
  contacts: z.array(contactSchema).optional(),
}) satisfies z.ZodType<NonTaxDebtInput>;

export type NonTaxDebtFormSchema = z.infer<typeof nonTaxDebtSchema>;

const debtInfoSchema = z.object({
  nonTaxDebts: z.array(nonTaxDebtSchema).min(1, 'At least one debt is required'),
}) satisfies z.ZodType<DebtInfoInput>;

export type DebtInfoFormSchema = z.infer<typeof debtInfoSchema>;

// -----------------------
// Child Component: Debt + Contacts
// -----------------------
type DebtItemProps = {
  debtIndex: number;
  control: Control<DebtInfoFormSchema>;
  register: any;
  errors: any;
  removeDebt: (index: number) => void;
  debtDocs: Record<number, DocumentInput[]>;
  setDebtDocs: React.Dispatch<React.SetStateAction<Record<number, DocumentInput[]>>>;
  getValues: any;
  setValue: any;
};

function DebtItem({ debtIndex, control, register, errors, removeDebt, debtDocs, setDebtDocs, getValues, setValue }: DebtItemProps) {

  const { fields: contacts, append: appendContact, remove: removeContact } = useFieldArray({
    control,
    name: `nonTaxDebts.${debtIndex}.contacts` as const,
  });

  const docs = debtDocs[debtIndex] || [];

  const handleUploadComplete = (
  uploadedFiles: { name: DocumentName; url: string; size?: number }[],
  // docName: DocumentName
) => {
  const updated = [
    ...(docs ?? []), // keep existing docs
    ...uploadedFiles.map((f) => ({
      name: f.name,
      url: f.url,
      size: f.size ?? 0, // <- ensure a number
    })),
  ];

  setDebtDocs((prev) => ({ ...prev, [debtIndex]: updated }));
  setValue(`nonTaxDebts.${debtIndex}.documents`, updated);
};


  return (
    <div className="border rounded-lg p-4 mb-6">
      <h3 className="font-semibold mb-2">Debt #{debtIndex + 1}</h3>

      <Input
        label="Creditor Name"
        {...register(`nonTaxDebts.${debtIndex}.creditorName`)}
        error={errors.nonTaxDebts?.[debtIndex]?.creditorName?.message}
        required
      />
      <Input
        label="Creditor Address"
        {...register(`nonTaxDebts.${debtIndex}.creditorAddress`)}
        error={errors.nonTaxDebts?.[debtIndex]?.creditorAddress?.message}
        required
      />
      <Input
        type="number"
        label="Amount Owed"
        {...register(`nonTaxDebts.${debtIndex}.amountOwed`, { valueAsNumber: true })}
        error={errors.nonTaxDebts?.[debtIndex]?.amountOwed?.message}
        required
      />
      <Input
        label="Description"
        {...register(`nonTaxDebts.${debtIndex}.description`)}
        error={errors.nonTaxDebts?.[debtIndex]?.description?.message}
        required
      />

      {/* Documents */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Documents</h4>

        {docs.length > 0 && (
          <div className="flex flex-col gap-1 mb-2">
            {docs.map((doc, idx) => (
              <a key={idx} href={doc.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                {doc.name} – View
              </a>
            ))}
          </div>
        )}

        <Controller
          control={control}
          name={`nonTaxDebts.${debtIndex}.documents`}
          render={() => (
            <UploadZone
              // initialFiles={docs} // <- pass the existing docs here
              name={`nonTaxDebts.${debtIndex}.documents`}
              label="Upload Supporting Document"
              onUploadComplete={(files) =>
                handleUploadComplete(
                  files.map((f) => ({ name: DocumentName.NonTaxDebt, url: f.url, size: f.size }))
                  // DocumentName.NonTaxDebt
                )
              }
              getValues={getValues}
              setValue={setValue}
            />
          )}
        />
      </div>

      {/* Contacts */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Contacts</h4>
        {contacts.map((contact, contactIndex) => (
          <div key={contact.id} className="border p-2 mb-2 rounded">
            <Input
              label="Name"
              {...register(`nonTaxDebts.${debtIndex}.contacts.${contactIndex}.name`)}
              error={errors.nonTaxDebts?.[debtIndex]?.contacts?.[contactIndex]?.name?.message}
              required
            />
            <Input
              label="Phone"
              {...register(`nonTaxDebts.${debtIndex}.contacts.${contactIndex}.phone`)}
              error={errors.nonTaxDebts?.[debtIndex]?.contacts?.[contactIndex]?.phone?.message}
              required
            />
            <Input
              label="Email"
              {...register(`nonTaxDebts.${debtIndex}.contacts.${contactIndex}.email`)}
              error={errors.nonTaxDebts?.[debtIndex]?.contacts?.[contactIndex]?.email?.message}
              required
            />
            <Button type="button" className="mt-2" onClick={() => removeContact(contactIndex)}>
              Remove Contact
            </Button>
          </div>
        ))}

        <Button
          type="button"
          onClick={() =>
            appendContact({
              name: '',
              phone: '',
              email: '',
            })
          }
        >
          + Add Contact
        </Button>
      </div>

      <Button type="button" className="mt-4" onClick={() => removeDebt(debtIndex)}>
        Remove Debt
      </Button>
    </div>
  );
}

// -----------------------
// Main Component
// -----------------------
export default function StepOne() {
  const { step, gotoNextStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updateDebtInfo] = useUpdateDebtInfoMutation();

  // Local state for documents
  const [debtDocs, setDebtDocs] = useState<Record<number, DocumentInput[]>>({});

  const mapNonTaxDebtForForm = (debt: any): NonTaxDebtFormSchema => ({
    creditorName: debt.creditorName ?? '',
    creditorAddress: debt.creditorAddress ?? '',
    amountOwed: debt.amountOwed ?? 0,
    description: debt.description ?? '',
    documents: debt.documents ?? [],
    contacts:
      debt.contacts?.map((c: any) => ({
        name: c.name ?? '',
        phone: c.phone ?? '',
        email: c.email ?? '',
      })) ?? [],
  });

  const defaultValues: DebtInfoFormSchema = {
    nonTaxDebts:
      data?.getMyIntake?.nonTaxDebts?.map(mapNonTaxDebtForForm) ??
      formData.nonTaxDebts?.map(mapNonTaxDebtForForm) ??
      [
        {
          creditorName: '',
          creditorAddress: '',
          amountOwed: 0,
          description: '',
          documents: [],
          contacts: [],
        },
      ],
  };

  const {
    register,
    handleSubmit,
    watch,
    control,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<DebtInfoFormSchema>({
    resolver: zodResolver(debtInfoSchema),
    defaultValues,
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'nonTaxDebts',
  });

  // Sync documents state with server
  useEffect(() => {
    if (data?.getMyIntake?.nonTaxDebts) {
      const mapped = data.getMyIntake.nonTaxDebts.map(mapNonTaxDebtForForm);
      reset({ nonTaxDebts: mapped });
      setFormData({ nonTaxDebts: mapped });

     const docsState: Record<number, DocumentInput[]> = {};
     data.getMyIntake.nonTaxDebts.forEach((d, i) => {
      docsState[i] = d.documents ?? [];
      setValue(`nonTaxDebts.${i}.documents`, d.documents ?? []);
    });
      setDebtDocs(docsState);
    }
  }, [data, reset, setFormData]);

  // Watch for changes
  useEffect(() => {
    const subscription = watch((values) => {
      const safeValues: DebtInfoFormSchema = {
        nonTaxDebts: values.nonTaxDebts?.map((d, i) => ({
          creditorName: d?.creditorName ?? '',
          creditorAddress: d?.creditorAddress ?? '',
          amountOwed: d?.amountOwed ?? 0,
          description: d?.description ?? '',
          // documents: debtDocs[i] ?? [],
          documents: debtDocs[i]?.map(d => ({ name: d.name, url: d.url })) ?? [],
          contacts: d?.contacts?.map((c) => ({
            name: c?.name ?? '',
            phone: c?.phone ?? '',
            email: c?.email ?? '',
          })) ?? [],
        })) ?? [],
      };
      setFormData((prev) => ({ ...prev, ...safeValues }));
    });
    return () => subscription.unsubscribe();
  }, [watch, setFormData, debtDocs]);

  const onSubmit: SubmitHandler<DebtInfoFormSchema> = async (values) => {
    setLoading(true);
    try {
      const session = await getSession();
      const token = session?.user?.accessToken;
      if (!token) throw new Error('No access token found');

      const payload: DebtInfoInput = {
        nonTaxDebts: values.nonTaxDebts.map((d, i) => ({
          creditorName: d.creditorName,
          creditorAddress: d.creditorAddress,
          amountOwed: d.amountOwed,
          description: d.description,
           documents: debtDocs[i]?.map(doc => ({
            name: doc.name,
            url: doc.url,
          })) ?? [],
          contacts: d.contacts?.map((c) => ({
            name: c.name,
            phone: c.phone,
            email: c.email,
          })),
        })),
      };

      await updateDebtInfo({ variables: { input: payload } });

      setFormData(values);
      gotoNextStep();
    } catch (error) {
      console.error('Error updating debt info:', error);
    } finally {
      setLoading(false);
    }
  };

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="List your Non-Tax Debts"
          description="Provide details of creditors, outstanding amounts, related contacts, and supporting documents."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          id={`rhf-${step}`}
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          {fields.map((field, index) => (
            <DebtItem
              key={field.id}
              debtIndex={index}
              control={control}
              register={register}
              errors={errors}
              removeDebt={remove}
              debtDocs={debtDocs}
              setDebtDocs={setDebtDocs}
              getValues={getValues}
              setValue={setValue}
            />
          ))}

          <Button
            type="button"
            onClick={() =>
              append({
                creditorName: '',
                creditorAddress: '',
                amountOwed: 0,
                description: '',
                documents: [],
                contacts: [],
              })
            }
          >
            + Add Another Debt
          </Button>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex items-center justify-center rounded bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-70"
          >
            {loading ? <Loader size="sm" className="text-white" /> : 'Done'}
          </button>
        </form>
      </div>
    </>
  );
}

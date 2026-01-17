'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';

import FormSummary from '@/app/shared/multi-step/cra-debt-schedule-intake/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/cra-debt-schedule-intake';
import { Input, Loader, Button } from 'rizzui';
import { z } from 'zod';
import { DebtInfoInput, useGetMyIntakeQuery, useUpdateDebtInfoMutation, DocumentName } from '@/graphql/generated';
import UploadZone from '@core/ui/file-upload/upload-zone';

const TAX_TYPES = ['HST', 'Corporate Tax', 'Personal Tax', 'Payroll Contributions'];

const taxDebtSchema = z.object({
  type: z.string().min(1),
  accountNumber: z.string().optional(),
  amountOwed: z.number().optional(),
  documents: z.array(
    z.object({
      name: z.nativeEnum(DocumentName),
      url: z.string().url(),
    })
  ),
});

const formSchema = z.object({
  taxDebts: z.array(taxDebtSchema).length(TAX_TYPES.length),
});

type FormDataType = z.infer<typeof formSchema>;

export default function StepOneTaxDebt() {
  const { gotoNextStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updateDebtInfo] = useUpdateDebtInfoMutation();

  const { register, handleSubmit, reset, control, watch, setValue, formState: { errors } } = useForm<FormDataType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      taxDebts: TAX_TYPES.map(type => ({ type, accountNumber: '', amountOwed: undefined, documents: [] })),
    },
    mode: 'onChange',
  });

  const taxDebts = watch('taxDebts');

  // Initialize form and documents from API
  useEffect(() => {
    const intakeDebts = data?.getMyIntake?.taxDebts ?? [];
    const mapped = TAX_TYPES.map((type, idx) => {
      const existing = intakeDebts[idx];
      // initialize form
      setValue(`taxDebts.${idx}.documents`, existing?.documents ?? []);
      return {
        type,
        accountNumber: existing?.accountNumber ?? '',
        amountOwed: existing?.amountOwed ?? undefined,
        documents: existing?.documents ?? [],
      };
    });
    reset({ taxDebts: mapped });

    if (intakeDebts.length)
      setFormData(prev => ({ ...prev, taxDebts: intakeDebts }));
  }, [data, reset, setFormData, setValue]);

  const onSubmit: SubmitHandler<FormDataType> = async (values) => {
    setLoading(true);
    try {
      const debts: DebtInfoInput['taxDebts'] = (values.taxDebts ?? []).map(td => ({
        type: td.type!,
        accountNumber: td.accountNumber,
        amountOwed: td.amountOwed,
        documents: (td.documents ?? []).map(d => ({ name: d.name, url: d.url })),
      }));

      const res = await updateDebtInfo({ variables: { input: { taxDebts: debts } } });

      setFormData(prev => ({
        ...prev,
        taxDebts: res.data?.updateDebtInfo.taxDebts ?? [],
      }));

      gotoNextStep();
    } catch (err) {
      console.error('Error saving tax debts:', err);
    } finally {
      setLoading(false);
    }
  };

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Your Tax Debts"
          description="Please provide your tax debts so we can help you with recovery."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          {taxDebts.map((debt, idx) => (
            <div key={idx} className="grid gap-4 border p-4 rounded">
              <Input
                label="Debt Type"
                {...register(`taxDebts.${idx}.type` as const)}
                disabled
              />
              <Input
                label="Account Number"
                {...register(`taxDebts.${idx}.accountNumber` as const)}
                error={errors.taxDebts?.[idx]?.accountNumber?.message}
              />
              <Input
                label="Amount Owed"
                type="number"
                {...register(`taxDebts.${idx}.amountOwed` as const, { valueAsNumber: true })}
                error={errors.taxDebts?.[idx]?.amountOwed?.message}
              />

              <div className="mt-2">
                <h4 className="font-semibold mb-2">Documents</h4>

                <Controller
                  control={control}
                  name={`taxDebts.${idx}.documents`}
                  render={({ field }) => (
                    <>
                      {field.value?.length > 0 && (
                        <div className="flex flex-col gap-1 mb-2">
                          {field.value.map((doc, dIdx) => (
                            <a
                              key={dIdx}
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 underline"
                            >
                              {doc.name} – View
                            </a>
                          ))}
                        </div>
                      )}

                      <UploadZone
                        name={`taxDebts.${idx}.documents`}
                        label="Upload Supporting Document"
                        getValues={() => field.value ?? []}
                        setValue={() => {}}
                        onUploadComplete={(files) => {
                          const updated = [...(field.value ?? []), ...files.map(f => ({ name: DocumentName.TaxDebt, url: f.url }))];
                          field.onChange(updated);
                        }}
                      />
                    </>
                  )}
                />
              </div>
            </div>
          ))}

          <Button
            type="submit"
            className="mt-4 flex items-center justify-center rounded bg-black px-4 py-2 text-white hover:bg-gray-800"
            disabled={loading}
          >
            {loading ? <Loader size="sm" className="text-white" /> : 'Save and Continue'}
          </Button>
        </form>
      </div>
    </>
  );
}

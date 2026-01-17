'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import FormSummary from '@/app/shared/multi-step/business-details/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/business-details';
import { Input, Loader } from 'rizzui';
import { z } from 'zod';
import {
  BusinessInfoInput,
  useGetMyIntakeQuery,
  useUpdateBusinessInfoMutation,
} from '@/graphql/generated';

const stepOneSchema = z.object({
  businessName: z.string().min(1),
  businessAddress: z.string().min(1),
  businessPhone: z.string().min(1),
  businessEmail: z.string().email(),
  businessNumber: z.string().optional(),
  gstNumber: z.string().optional(),
  shareholders: z.array(z.any()).optional(),
  directors: z.array(z.any()).optional(),
  dateOfIncorporation: z.string().min(1),
  dateOfSale: z.string().min(1),
}) satisfies z.ZodType<BusinessInfoInput>;

type StepOneSchema = z.infer<typeof stepOneSchema>;

export default function StepOne() {
  const { step, gotoNextStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updateBusinessInfo] = useUpdateBusinessInfoMutation();

  function toDateInputString(date?: string | null): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().split('T')[0]; // YYYY-MM-DD
  }

  const businessInfo: StepOneSchema | null = useMemo(() => {
    if (!data?.getMyIntake) return null;

    return {
      businessName: data.getMyIntake.businessName ?? '',
      businessAddress: data.getMyIntake.businessAddress ?? '',
      businessPhone: data.getMyIntake.businessPhone ?? '',
      businessEmail: data.getMyIntake.businessEmail ?? '',
      businessNumber: data.getMyIntake.businessNumber ?? undefined,
      gstNumber: data.getMyIntake.gstNumber ?? undefined,
      shareholders: (data.getMyIntake.shareholders ?? []).map((s, i) => ({
        firstName: s.firstName,
        lastName: s.lastName,
        shares: s.shares,
        // Preserve documents from Jotai if present
        documents: formData.shareholders?.[i]?.documents ?? s.documents ?? [],
      })),
      directors: (data.getMyIntake.directors ?? []).map((d) => ({
        firstName: d.firstName,
        lastName: d.lastName,
      })),
      dateOfIncorporation: toDateInputString(data.getMyIntake.dateOfIncorporation),
      dateOfSale: toDateInputString(data.getMyIntake.dateOfSale),
    };
  }, [data, formData.shareholders]);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<StepOneSchema>({
    resolver: zodResolver(stepOneSchema),
    defaultValues: businessInfo ?? ({} as StepOneSchema),
    mode: 'onChange',
  });

  useEffect(() => {
    if (businessInfo) reset(businessInfo);
  }, [businessInfo, reset]);

  const onSubmit: SubmitHandler<StepOneSchema> = async (values) => {
    setLoading(true);
    try {
      // Merge in documents from formData to prevent overwriting
     const shareholdersWithDocs = values.shareholders?.map((s, i) => ({
        firstName: s.firstName,
        lastName: s.lastName,
        shares: s.shares,
        documents: (formData.shareholders?.[i]?.documents ?? []).map(d => ({
          name: d.name,
          url: d.url,
        })), // remove __typename
        }));

      const payload: BusinessInfoInput = {
        ...values,
        shareholders: shareholdersWithDocs,
        dateOfIncorporation: new Date(values.dateOfIncorporation),
        dateOfSale: new Date(values.dateOfSale),
      };

      await updateBusinessInfo({ variables: { input: payload } });
      setFormData((prev) => ({ ...prev, ...values, shareholders: shareholdersWithDocs }));
      gotoNextStep();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Business Information"
          description="Provide your business info, incorporation and sale dates."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          id={`rhf-${step}`}
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          <Input label="Business Name" {...register('businessName')} error={errors.businessName?.message} required />
          <Input label="Business Address" {...register('businessAddress')} error={errors.businessAddress?.message} required />
          <Input label="Phone Number" {...register('businessPhone')} error={errors.businessPhone?.message} required />
          <Input label="Email" type="email" {...register('businessEmail')} error={errors.businessEmail?.message} required />
          <Input label="Business Number (optional)" {...register('businessNumber')} error={errors.businessNumber?.message} />
          <Input label="GST/HST/PST Number (optional)" {...register('gstNumber')} error={errors.gstNumber?.message} />
          <Input label="Date of Incorporation" type="date" {...register('dateOfIncorporation')} error={errors.dateOfIncorporation?.message} required />
          <Input label="Date of Sale (Canmore Acquisition)" type="date" {...register('dateOfSale')} error={errors.dateOfSale?.message} required />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex items-center justify-center rounded bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-70"
          >
            {loading ? <Loader size="sm" className="text-white" /> : 'Next'}
          </button>
        </form>
      </div>
    </>
  );
}

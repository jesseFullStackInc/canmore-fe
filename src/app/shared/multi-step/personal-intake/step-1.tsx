'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { getSession } from 'next-auth/react';

import FormSummary from '@/app/shared/multi-step/personal-intake/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/personal-intake';
import { Input, Loader } from 'rizzui';
import { z } from 'zod';
import { PersonalInfoInput, useGetMyIntakeQuery, useUpdatePersonalInfoMutation } from '@/graphql/generated';

// Zod schema for form validation
const stepOneSchema = z.object({
  legalName: z.string().min(1, 'Name is required'),
  address: z.string().min(1, 'Address is required'),
  phone: z.string().min(10, 'Phone is required'),
  sin: z.string().min(9, 'SIN is required'),
  email: z.string().email('Invalid email'),
}) satisfies z.ZodType<PersonalInfoInput>;

type StepOneSchema = z.infer<typeof stepOneSchema>;

export default function StepOne() {
  const { step, gotoNextStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  // Fetch personal info from GraphQL
  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updatePersonalInfo] = useUpdatePersonalInfoMutation();

  // Prepare default values
  const defaultValues: StepOneSchema = {
    legalName: data?.getMyIntake?.legalName ?? formData.legalName ?? '',
    address: data?.getMyIntake?.address ?? formData.address ?? '',
    phone: data?.getMyIntake?.phone ?? formData.phone ?? '',
    sin: data?.getMyIntake?.sin ?? formData.sin ?? '',
    email: data?.getMyIntake?.email ?? formData.email ?? '',
  };

  // const {
  //   register,
  //   handleSubmit,
  //   watch,
  //   formState: { errors },
  //   reset,
  // } = useForm<StepOneSchema>({
  //   resolver: zodResolver(stepOneSchema),
  //   defaultValues,
  //   mode: 'onChange',
  // });
  const {
  register,
  handleSubmit,
  watch,
  formState: { errors },
  reset,
} = useForm<StepOneSchema>({
  resolver: zodResolver(stepOneSchema),
  defaultValues: {   // ✅ just empty placeholders
    legalName: '',
    address: '',
    phone: '',
    sin: '',
    email: '',
  },
  mode: 'onChange',
});

  // Reset form when GraphQL data changes
  useEffect(() => {
    if (data?.getMyIntake) {
      console.log(data.getMyIntake)
      const personal = {
        legalName: data.getMyIntake.legalName ?? '',
        address: data.getMyIntake.address ?? '',
        phone: data.getMyIntake.phone ?? '',
        sin: data.getMyIntake.sin ?? '',
        email: data.getMyIntake.email ?? '',
      };
      reset(personal);
      setFormData(personal);
    }
  }, [data, reset, setFormData]);

  // Sync watched fields with Jotai
  useEffect(() => {
    const subscription = watch((values) => setFormData(prev => ({ ...prev, ...values })));
    return () => subscription.unsubscribe();
  }, [watch, setFormData]);

  // Submit handler
  const onSubmit: SubmitHandler<StepOneSchema> = async (values) => {
  console.log('Submitting values:', values);

  setLoading(true);
  try {
    const session = await getSession();
    const token = session?.user?.accessToken;
    if (!token) throw new Error('No access token found');

    // Map values to ensure all fields are present
   const payload: PersonalInfoInput = {
      legalName: values.legalName, // do NOT use ?? null
      address: values.address,
      phone: values.phone,
      sin: values.sin,
      email: values.email,
    };
    const res = await updatePersonalInfo({
      variables: { input: payload },
      // context: { headers: { Authorization: `Bearer ${token}` } },
    });
  //   const res = await updatePersonalInfo({
  // variables: { input: { ...payload } },
  //       context: { headers: { Authorization: `Bearer ${token}` } },
  // });

    console.log('Mutation response:', res);

    setFormData(prev => ({ ...prev, ...values }));
    gotoNextStep();
  } catch (error) {
    console.error('Error updating personal info:', error);
  } finally {
    setLoading(false);
  }
};

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Tell us about yourself"
          description="Please provide your personal information so we can continue with the intake process."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          id={`rhf-${step}`}
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          <Input label="Name on Legal ID" {...register('legalName')} error={errors.legalName?.message} required />
          <Input label="Address" {...register('address')} error={errors.address?.message} required />
          <Input label="Phone" {...register('phone')} error={errors.phone?.message} required />
          <Input label="SIN Number" {...register('sin')} error={errors.sin?.message} required />
          <Input label="Email" type="email" {...register('email')} error={errors.email?.message} required />

        <button
  type="submit"
  disabled={loading}
  className="mt-4 flex items-center justify-center rounded bg-black px-4 py-2 text-white hover:bg-gray-800 disabled:opacity-70"
>
  {loading ? <Loader size="sm" className="text-white" /> : 'Done'}
</button>
        </form>
      </div>
    </>
  );
}

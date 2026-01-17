'use client';

import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { getSession } from 'next-auth/react';

import FormSummary from '@/app/shared/multi-step/witness-intake/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/witness-intake';
import { Input, Loader } from 'rizzui';
import { z } from 'zod';
import { WitnessInfoInput, useGetMyIntakeQuery, useUpdateWitnessInfoMutation } from '@/graphql/generated';

// Zod schema based on WitnessInfoInput
const witnessSchema = z.object({
  witnessName: z.string().min(1, 'Witness name is required'),
  witnessAddress: z.string().min(1, 'Witness address is required'),
  witnessPhone: z.string().min(10, 'Phone number is required'),
  witnessEmail: z.string().email('Invalid email'),
}) satisfies z.ZodType<WitnessInfoInput>;

type WitnessSchema = z.infer<typeof witnessSchema>;

export default function WitnessInfoStep() {
  const { step, gotoNextStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);

  // Fetch current intake data
  const { data, loading: queryLoading } = useGetMyIntakeQuery();
  const [updateWitnessInfo] = useUpdateWitnessInfoMutation();

  // Default values: GraphQL data -> local state -> empty
  const defaultValues: WitnessSchema = {
    witnessName: data?.getMyIntake?.witnessName ?? formData.witnessName ?? '',
    witnessAddress: data?.getMyIntake?.witnessAddress ?? formData.witnessAddress ?? '',
    witnessPhone: data?.getMyIntake?.witnessPhone ?? formData.witnessPhone ?? '',
    witnessEmail: data?.getMyIntake?.witnessEmail ?? formData.witnessEmail ?? '',
  };

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm<WitnessSchema>({
    resolver: zodResolver(witnessSchema),
    defaultValues,
    mode: 'onChange',
  });

  // Reset form when GraphQL data changes
  useEffect(() => {
    if (data?.getMyIntake) {
      const witnessInfo = {
        witnessName: data.getMyIntake.witnessName ?? '',
        witnessAddress: data.getMyIntake.witnessAddress ?? '',
        witnessPhone: data.getMyIntake.witnessPhone ?? '',
        witnessEmail: data.getMyIntake.witnessEmail ?? '',
      };
      reset(witnessInfo);
      setFormData(prev => ({ ...prev, ...witnessInfo }));
    }
  }, [data, reset, setFormData]);

  // Keep Jotai state in sync
  useEffect(() => {
    const subscription = watch(values => setFormData(prev => ({ ...prev, ...values })));
    return () => subscription.unsubscribe();
  }, [watch, setFormData]);

  // Submit handler
  const onSubmit: SubmitHandler<WitnessSchema> = async (values) => {
    setLoading(true);
    try {
      const session = await getSession();
      const token = session?.user?.accessToken;
      if (!token) throw new Error('No access token found');

      const payload: WitnessInfoInput = {
        witnessName: values.witnessName,
        witnessAddress: values.witnessAddress,
        witnessPhone: values.witnessPhone,
        witnessEmail: values.witnessEmail,
      };

      const res = await updateWitnessInfo({
        variables: { input: payload },
      });

      console.log('Mutation response:', res);

      setFormData(prev => ({ ...prev, ...values }));
      gotoNextStep();
    } catch (error) {
      console.error('Error updating witness info:', error);
    } finally {
      setLoading(false);
    }
  };

  if (queryLoading) return <Loader />;

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Witness Information"
          description="Please provide the witness details for the intake process."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          id={`rhf-${step}`}
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          <Input
            label="Witness Name"
            {...register('witnessName')}
            error={errors.witnessName?.message}
            required
          />
          <Input
            label="Witness Address"
            {...register('witnessAddress')}
            error={errors.witnessAddress?.message}
            required
          />
          <Input
            label="Witness Phone"
            {...register('witnessPhone')}
            error={errors.witnessPhone?.message}
            required
          />
          <Input
            label="Witness Email"
            type="email"
            {...register('witnessEmail')}
            error={errors.witnessEmail?.message}
            required
          />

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

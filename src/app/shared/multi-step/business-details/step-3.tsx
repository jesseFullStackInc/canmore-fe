'use client';

import { useAtom } from 'jotai';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import FormSummary from '@/app/shared/multi-step/business-details/form-summary';
import { useStepperOne, formDataAtom } from '@/app/shared/multi-step/business-details';
import { Input, Button, Loader } from 'rizzui';
import { z } from 'zod';
import {
  BusinessInfoInput,
  DirectorInput,
  useUpdateBusinessInfoMutation,
} from '@/graphql/generated';
import { useState } from 'react';

// Schema for Step 3 - Directors
const directorSchema = z.object({
  firstName: z.string().min(1, 'First Name is required'),
  lastName: z.string().min(1, 'Last Name is required'),
});

const stepThreeSchema = z.object({
  directors: z.array(directorSchema).min(1, 'At least one director is required'),
});

type StepThreeSchema = z.infer<typeof stepThreeSchema>;

export default function StepThree() {
  const { step, gotoNextStep, gotoPrevStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [loading, setLoading] = useState(false);
  const [updateBusinessInfo] = useUpdateBusinessInfoMutation();

  const { register, control, handleSubmit, formState: { errors } } = useForm<StepThreeSchema>({
    resolver: zodResolver(stepThreeSchema),
    defaultValues: {
      directors: formData.directors as DirectorInput[] || [{ firstName: '', lastName: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'directors',
  });

  const onSubmit: SubmitHandler<StepThreeSchema> = async (values) => {
    setLoading(true);
    try {
      const payload: BusinessInfoInput = {
        ...formData,
        directors: values.directors as DirectorInput[],
      };

      await updateBusinessInfo({ variables: { input: payload } });
      setFormData((prev) => ({ ...prev, ...values }));
      gotoNextStep();
    } catch (error) {
      console.error('Error updating directors:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Directors List"
          description="Add all directors of the business."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          {fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 border-b border-gray-200 pb-4">
              <Input
                label="First Name"
                placeholder="John"
                {...register(`directors.${index}.firstName` as const)}
                error={errors.directors?.[index]?.firstName?.message}
              />
              <Input
                label="Last Name"
                placeholder="Doe"
                {...register(`directors.${index}.lastName` as const)}
                error={errors.directors?.[index]?.lastName?.message}
              />
              <Button
                variant="outline"
                rounded="pill"
                type="button"
                onClick={() => remove(index)}
                className="mt-2 text-red-600 border-red-600 hover:bg-red-600 hover:text-white"
              >
                Remove
              </Button>
            </div>
          ))}

          <Button
            type="button"
            onClick={() => append({ firstName: '', lastName: '' })}
            rounded="pill"
            variant="outline"
            className="mt-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          >
            Add Director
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

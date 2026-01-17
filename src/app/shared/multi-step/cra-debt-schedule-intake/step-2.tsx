'use client';

import { useEffect } from 'react';
import { useForm, SubmitHandler, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUpdateCraInfoMutation, CraInfoInput, ContactInput } from '@/graphql/generated';
import { useAtom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { useStepperOne } from '@/app/shared/multi-step/cra-debt-schedule-intake';
import { Input, Loader, Button } from 'rizzui';

// -----------------------
// Update FormDataType
// -----------------------
export type FormDataType = {
  craContacts: ContactInput[];
};

// Initial data for the atom
export const initialFormData: FormDataType = {
  craContacts: [{ name: '', email: '', phone: '' }],
};

// Atom
export const formDataAtom = atomWithStorage<FormDataType>('craFormData', initialFormData);

// -----------------------
// Zod Schema
// -----------------------
const craSchema = z.object({
  craContacts: z.array(
    z.object({
      name: z.string().min(1, 'Name is required'),
      email: z.string().email('Invalid email'),
      phone: z.string().optional(),
    })
  ),
});

type FormValues = z.infer<typeof craSchema>;

// -----------------------
// Component
// -----------------------
export default function CRAForm() {
  const [updateCRAInfo, { loading }] = useUpdateCraInfoMutation();
  const [formData, setFormData] = useAtom(formDataAtom);
  const { step, gotoNextStep, gotoPrevStep } = useStepperOne();

  const { register, handleSubmit, control, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(craSchema),
    defaultValues: {
      craContacts: formData.craContacts || [{ name: '', email: '', phone: '' }],
    },
    mode: 'onChange',
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'craContacts',
  });

  // Reset form when formData changes
  useEffect(() => {
    reset({
      craContacts: formData.craContacts.length
        ? formData.craContacts.map(c => ({
            name: c.name || '',
            email: c.email || '',
            phone: c.phone || '',
          }))
        : [{ name: '', email: '', phone: '' }],
    });
  }, [formData, reset]);

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    try {
      const input: CraInfoInput = { craContacts: values.craContacts };
      const { data } = await updateCRAInfo({ variables: { input } });

      if (data?.updateCRAInfo) {
        const mappedContacts: ContactInput[] = data.updateCRAInfo.craContacts.map(c => ({
          name: c.name,
          email: c.email,
          phone: c.phone ?? '',
        }));

        setFormData({ craContacts: mappedContacts });
        gotoNextStep();
      }
    } catch (err) {
      console.error('Error updating CRA info:', err);
    }
  };

  return (
    <div className="col-span-full flex flex-col items-center gap-6">
      <h2 className="text-2xl font-semibold">CRA Contacts</h2>
      <p className="text-gray-600 mb-4 text-center">
        Add your CRA contacts below. You can add multiple entries.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-3xl grid gap-6 bg-white p-6 rounded-lg shadow-lg"
      >
        {fields.map((field, index) => (
          <div key={field.id} className="border rounded-lg p-4 bg-gray-50 shadow-sm grid gap-3">
            <h3 className="text-lg font-medium">Contact #{index + 1}</h3>

            <Input
              label="Name"
              {...register(`craContacts.${index}.name`)}
              error={errors.craContacts?.[index]?.name?.message}
              required
            />
            <Input
              label="Email"
              {...register(`craContacts.${index}.email`)}
              error={errors.craContacts?.[index]?.email?.message}
              required
            />
            <Input
              label="Phone"
              {...register(`craContacts.${index}.phone`)}
              error={errors.craContacts?.[index]?.phone?.message}
            />

            <Button type="button" className="mt-2" onClick={() => remove(index)}>
              Remove Contact
            </Button>
          </div>
        ))}

        <Button
          type="button"
          className="w-full"
          onClick={() => append({ name: '', email: '', phone: '' })}
        >
          + Add Another Contact
        </Button>

        <div className="flex justify-between mt-6">
          <Button type="button" onClick={gotoPrevStep}>
            Back
          </Button>

          <Button type="submit" disabled={loading}>
            {loading ? <Loader size="sm" className="text-white" /> : 'Save and Continue'}
          </Button>
        </div>
      </form>
    </div>
  );
}

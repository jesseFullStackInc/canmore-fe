'use client';

import { useAtom } from 'jotai';
import dynamic from 'next/dynamic';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';

import FormSummary from '@/app/shared/multi-step/documents-intake/form-summary';
import UploadZone from '@core/ui/file-upload/upload-zone';
import { Loader, Text } from 'rizzui';
import { formDataAtom, useStepperOne } from '@/app/shared/multi-step/documents-intake';
import { formStep7Schema, FormStep7Schema } from '@/validators/multistep-form.schema';
import { DocumentName, useGetMyIntakeQuery, useUploadDocumentMutation } from '@/graphql/generated';

interface FileType {
  name: string;
  url: string;
}

const QuillEditor = dynamic(() => import('@core/ui/quill-editor'), {
  ssr: false,
  loading: () => (
    <div className="grid h-[169px] place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

export default function StepTwo() {
  const { step, gotoNextStep, gotoPrevStep } = useStepperOne();
  const [formData, setFormData] = useAtom(formDataAtom);
  const [documents, setDocuments] = useState<FileType[]>([]);
  const [uploadComplete, setUploadComplete] = useState(false);

  // GraphQL
  const { data: intakeData, loading: intakeLoading } = useGetMyIntakeQuery();
  const [uploadDocumentsMutation, { loading: saving }] = useUploadDocumentMutation();

  const { control, setValue, getValues, handleSubmit } = useForm<FormStep7Schema>({
    resolver: zodResolver(formStep7Schema),
    defaultValues: { photos: formData.photos },
  });

  // Load existing Minute Book documents
  useEffect(() => {
    const existingDocs = intakeData?.getMyIntake?.documents || [];
    const minuteBooks = existingDocs.filter(doc => doc.name === DocumentName.MinuteBook);
    if (minuteBooks.length) {
      const files = minuteBooks.map(doc => ({ name: doc.name, url: doc.url }));
      setDocuments(files);
      setUploadComplete(true);
    }
  }, [intakeData]);

  const onSubmit: SubmitHandler<FormStep7Schema> = async (data) => {
    gotoNextStep();
  };

  const handleUploadComplete = async (uploadedFiles: FileType[]) => {
    setDocuments(uploadedFiles);
    setUploadComplete(true);

    try {
      for (const file of uploadedFiles) {
        await uploadDocumentsMutation({
          variables: {
            input: {
              name: DocumentName.MinuteBook,
              url: file.url,
            },
          },
        });
      }
      console.log('Minute Book document(s) uploaded successfully!');
    } catch (err) {
      console.error('Error uploading document(s):', err);
    }
  };

  return (
    <>
      <div className="col-span-full flex flex-col justify-center @5xl:col-span-5">
        <FormSummary
          title="Upload Your Minute Book"
          description="Please upload your corporate Minute Book documents. These files help us verify and process your company’s official records accurately."
        />
      </div>

      <div className="col-span-full flex items-center justify-center @5xl:col-span-7">
        <form
          id={`rhf-${step}`}
          onSubmit={handleSubmit(onSubmit)}
          className="grid flex-grow gap-6 rounded-lg bg-white p-5 @4xl:p-7 dark:bg-gray-0"
        >
          {/* Display all uploaded Minute Book documents */}
          {documents.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-4">
              {documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-md border p-3 min-w-[200px]"
                >
                  <Text className="truncate">{doc.name}</Text>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline ml-2"
                  >
                    View
                  </a>
                </div>
              ))}
            </div>
          )}

          <Controller
            name="photos"
            control={control}
            render={({ field }) => (
              <UploadZone
                label="Upload Minute Book Document"
                getValues={getValues}
                setValue={setValue}
                {...field}
                onUploadComplete={handleUploadComplete}
              />
            )}
          />

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              type="button"
              onClick={gotoPrevStep}
              className="flex-1 rounded-lg border border-gray-300 px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
            >
              Go Back
            </button>

          <button
  type="submit"
  disabled={!uploadComplete || saving || intakeLoading}
  className={`flex-1 rounded-lg bg-black px-6 py-3 text-white transition ${
    uploadComplete ? 'opacity-100' : 'opacity-50 cursor-not-allowed'
  } hover:bg-gray-800`}
>
  Next
</button>

          </div>
        </form>
      </div>
    </>
  );
}

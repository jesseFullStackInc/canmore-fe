import DocumentsMultiStepForm from '@/app/shared/multi-step/documents-intake';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <DocumentsMultiStepForm />;
}

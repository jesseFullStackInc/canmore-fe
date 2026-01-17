import BusinessDetailsMultiStepForm from '@/app/shared/multi-step/business-details';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <BusinessDetailsMultiStepForm />;
}

import PersonalMultiStepForm from '@/app/shared/multi-step/non-tax-debt-schedule-intake';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <PersonalMultiStepForm />;
}

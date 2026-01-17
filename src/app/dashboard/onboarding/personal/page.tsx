import PersonalMultiStepForm from '@/app/shared/multi-step/personal-intake';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <PersonalMultiStepForm />;
}

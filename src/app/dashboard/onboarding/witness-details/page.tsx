import WitnessMultiStepForm from '@/app/shared/multi-step/witness-intake';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <WitnessMultiStepForm />;
}

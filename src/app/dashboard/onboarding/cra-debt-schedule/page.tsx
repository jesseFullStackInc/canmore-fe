import CraDebtMultiStepForm from '@/app/shared/multi-step/cra-debt-schedule-intake';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Multi Step'),
};

export default function MultiStepFormPage() {
  return <CraDebtMultiStepForm />;
}

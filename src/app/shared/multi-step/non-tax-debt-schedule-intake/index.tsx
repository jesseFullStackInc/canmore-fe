'use client';

import { useAtom } from 'jotai';
import { atomWithReset, atomWithStorage } from 'jotai/utils';
import cn from '@core/utils/class-names';
import Footer from '@/app/dashboard/onboarding/non-tax-debt-schedule-details/footer';
import StepOne from '@/app/shared/multi-step/non-tax-debt-schedule-intake/step-1';
import Congratulations from '@/app/shared/multi-step/non-tax-debt-schedule-intake/congratulations';
import { NonTaxDebtInput, ContactInput } from '@/graphql/generated';
import type { ComponentType } from 'react';

// Form data type
export type FormDataType = {
  nonTaxDebts: NonTaxDebtInput[];
};

// Initial form data
export const initialFormData: FormDataType = {
  nonTaxDebts: [
    {
      creditorName: '',
      creditorAddress: '',
      amountOwed: 0,
      description: '',
      contacts: [{ name: '', email: '', phone: '' }] as ContactInput[],
      documents:[]
    },
  ],
};

// Jotai atoms
export const formDataAtom = atomWithStorage<FormDataType>(
  'intake.nonTaxDebt.v1',
  initialFormData
);

export enum Step {
  StepOne,
  StepFinal,
}

const firstStep = Step.StepOne;
export const stepperAtom = atomWithReset<Step>(firstStep);

// Stepper hook
export function useStepperOne() {
  const [step, setStep] = useAtom(stepperAtom);

  function gotoNextStep() {
    setStep((prev) => (prev + 1 <= Step.StepFinal ? prev + 1 : prev));
  }

  function gotoPrevStep() {
    setStep((prev) => (prev > firstStep ? prev - 1 : prev));
  }

  function resetStepper() {
    setStep(firstStep);
  }

  return {
    step,
    setStep,
    resetStepper,
    gotoNextStep,
    gotoPrevStep,
  };
}

// Map steps to components
const MAP_STEP_TO_COMPONENT: Record<Step, ComponentType> = {
  [Step.StepOne]: StepOne,
  [Step.StepFinal]: Congratulations,
};

export const stepOneTotalSteps = Object.keys(MAP_STEP_TO_COMPONENT).length;

// Main form component
export default function NonTaxDebtForm() {
  const [step] = useAtom(stepperAtom);
  const Component = MAP_STEP_TO_COMPONENT[step];

  return (
    <>
      <div
        className={cn(
          'mx-auto grid w-full max-w-screen-2xl grid-cols-12 place-content-center gap-6 px-5 py-10 @3xl:min-h-[calc(100vh-10rem)] @5xl:gap-8 @6xl:gap-16 xl:px-7'
        )}
      >
        <Component />
      </div>
      <Footer />
    </>
  );
}

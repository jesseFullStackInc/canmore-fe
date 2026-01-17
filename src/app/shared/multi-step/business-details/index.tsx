'use client';

import { useAtom } from 'jotai';
import { atomWithReset, atomWithStorage } from 'jotai/utils';
import cn from '@core/utils/class-names';
import Footer from '@/app/dashboard/onboarding/business-details/footer';
import StepOne from '@/app/shared/multi-step/business-details/step-1';
import StepTwo from '@/app/shared/multi-step/business-details/step-2';
import StepThree from '@/app/shared/multi-step/business-details/step-3';
import Congratulations from '@/app/shared/multi-step/business-details/congratulations';
import { BusinessInfoInput } from '@/graphql/generated';
import type { ComponentType } from 'react';

type FormDataType = BusinessInfoInput;

export const initialFormData: FormDataType = {
  businessName: '',
  businessAddress: '',
  businessEmail: '',
  businessPhone: '',
  businessNumber: '',
  gstNumber: '',
  dateOfIncorporation: '',
  dateOfSale: '',
  directors: [],
  shareholders: [],
};

export const formDataAtom = atomWithStorage<FormDataType>(
  'intake.business.v1',
  initialFormData
);

export enum Step {
  StepOne,
  StepTwo,
  StepThree,
  StepEight,
}

const firstStep = Step.StepOne;
export const stepperAtomOne = atomWithReset<Step>(firstStep);

export function useStepperOne() {
  const [step, setStep] = useAtom(stepperAtomOne);

  function gotoNextStep() {
    setStep(step + 1);
  }
  function gotoPrevStep() {
    setStep(step > firstStep ? step - 1 : step);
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

const MAP_STEP_TO_COMPONENT: Record<Step, ComponentType> = {
  [Step.StepOne]: StepOne,
  [Step.StepTwo]: StepTwo,
  [Step.StepThree]: StepThree,
  [Step.StepEight]: Congratulations,
};

export const stepOneTotalSteps = Object.keys(MAP_STEP_TO_COMPONENT).length;

export default function MultiStepFormOne() {
  const [step] = useAtom(stepperAtomOne);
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

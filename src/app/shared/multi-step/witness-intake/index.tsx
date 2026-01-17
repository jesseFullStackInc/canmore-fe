'use client';

import { useAtom } from 'jotai';
import { atomWithReset, atomWithStorage } from 'jotai/utils';
import cn from '@core/utils/class-names';
// import Footer from '@/app/multi-step/footer';
import Footer from '@/app/dashboard/onboarding/witness-details/footer';
import StepOne from '@/app/shared/multi-step/witness-intake/step-1';
import Congratulations from '@/app/shared/multi-step/witness-intake/congratulations';
import type { ComponentType } from 'react';
import type { WitnessInfoInput } from '@/graphql/generated';

// ✅ Form type directly from GraphQL schema
type FormDataType = WitnessInfoInput;

export const initialFormData: FormDataType = {
  witnessName: '',
  witnessAddress: '',
  witnessEmail: '',
  witnessPhone:''
};

export const formDataAtom = atomWithStorage<FormDataType>(
  'intake.witness.v1',
  initialFormData
);

export enum Step {
  StepOne,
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

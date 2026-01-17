'use client';

import Image from 'next/image';
import Confetti from 'react-confetti';
import congratulationsImg from '@public/hat-confetti.png';
import { useElementSize } from '@core/hooks/use-element-size';
import { useStepperOne } from '@/app/shared/multi-step/non-tax-debt-schedule-intake';

export default function Congratulations() {
  const [ref, { width, height }] = useElementSize();
  const { gotoPrevStep } = useStepperOne();

  return (
    <>
      <div ref={ref} className="col-span-full grid place-content-center text-center">
        <figure className="relative mx-auto grid place-content-center">
          <Image
            src={congratulationsImg}
            alt="congratulation image"
            priority
            className="mx-auto object-contain"
          />
          <figcaption className="mx-auto max-w-lg text-center">
            <h2 className="text-2xl text-white @7xl:text-3xl @[113rem]:text-4xl">
              Congratulations on providing your Personal Details
            </h2>
            <p className="mt-6 text-base text-white">
              Your personal details have been successfully submitted. Keep up the great work!
            </p>
          </figcaption>
        </figure>

        <button
          onClick={gotoPrevStep}
          className="mt-8 rounded-xl bg-white px-6 py-3 text-lg font-semibold text-gray-800 shadow-md hover:bg-gray-200"
        >
          Go Back
        </button>

        <Confetti className="!fixed mx-auto" width={width} height={height} />
      </div>
    </>
  );
}

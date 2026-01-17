'use client';

import Image from 'next/image';
import { Text, Title } from 'rizzui';
import cn from '@core/utils/class-names';
import { jobFeedBannerLogo, jobFeedLogo } from '@/data/job-feed-data';

export default function OnboardingHeader({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'relative mb-8 grid min-h-[344px] grid-cols-1 items-center px-6 pt-6 @lg:grid-cols-2 @lg:px-12 @7xl:px-24 @[2192px]:flex @[2192px]:items-center @[2192px]:justify-center dark:rounded-[10px] dark:border dark:border-muted dark:bg-gray-100/50',
        className
      )}
    >
      {/* Background Banner */}
      <Image
        fill
        priority
        alt="Canmore Acquisitions banner"
        src={jobFeedBannerLogo}
        className="rounded-[10px] object-cover dark:hidden"
      />

      {/* Text Content */}
      <div className="relative z-10 pb-6 @2xl:pb-0">
        <Title className="mb-6 text-2xl font-semibold leading-8 @2xl:leading-8 @4xl:text-4xl @4xl:leading-[40px]">
          Guiding Your Business,<br className="hidden @7xl:block" />
          Protecting Your Bottom Line.
        </Title>
        <Text className="mb-4 leading-6">
          We help small to medium-sized businesses confidently navigate their
          corporate responsibilities with expert support and customized
          strategies grounded in Canadian tax law.
        </Text>
        <Text className="leading-6 font-medium">
          We specialize in tax relief, corporate setup, payroll, and accounting
          services — everything you need to thrive, one smart step at a time.
        </Text>
      </div>

      {/* Logo / Side Image */}
      <Image
        src={jobFeedLogo}
        alt="Canmore Acquisitions logo"
        width={470}
        height={320}
        priority
        className="relative z-10 @lg:ml-6 dark:grayscale"
      />
    </div>
  );
}

import Header from '@/app/dashboard/onboarding/non-tax-debt-schedule-details/header';

export default function MultiStepLayoutDashboard({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen w-full bg-gradient-to-r from-[#136A8A] to-[#267871]">
      <Header />

      {/* This wrapper ensures full width inside the dashboard content area */}
      <div className="flex-1 w-full p-0">
        {children}
      </div>
    </div>
  );
}
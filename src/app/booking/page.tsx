import { Suspense } from "react";
import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";
import { PRICING_DISCLAIMER } from "@/lib/packages";
import { getPackages, getAddOns } from "@/lib/getPackages";

export const metadata: Metadata = {
  title: "Book Your Photo Booth",
  description: "Check real-time availability and send a photo booth booking inquiry.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const params = await searchParams;
  const [packages, addOns] = await Promise.all([getPackages(), getAddOns()]);

  return (
    <>
      <section className="bg-white py-14 text-[#222039] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-3">
            Real-Time Availability
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Book Your Event</h1>
          <p className="text-[#57556d]">
            Check availability and send a booking inquiry in a few easy steps. We&apos;ll follow up
            with the details.
          </p>
          <p className="text-[#57556d] text-sm mt-4">{PRICING_DISCLAIMER}</p>
        </div>
      </section>

      <section className="bg-white min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-20 pt-4">
          <div className="bg-white border border-[#dedbea] rounded-2xl p-6 sm:p-8">
            <Suspense
              fallback={
                <div className="flex items-center justify-center py-20">
                  <div className="w-8 h-8 border-2 border-[#a3a3a3]/30 border-t-[#a3a3a3] rounded-full animate-spin" />
                </div>
              }
            >
              <BookingForm defaultPackage={params.package} packages={packages} addOns={addOns} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { getSiteSettings } from "@/lib/getSiteSettings";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: "Contact Us",
    description: `Get in touch with ${settings.businessName}. Serving ${settings.city} and surrounding areas.`,
  };
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="bg-white py-14 text-[#222039] text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-3">Let&apos;s Connect</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Contact Us</h1>
          <p className="text-[#57556d]">Questions? Ready to chat? We typically respond within a few hours.</p>
        </div>
      </section>

      <section className="bg-[#f7f7fc] py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[#222039] mb-6">We&apos;d Love to Hear From You</h2>
            <div className="space-y-5">
              {[
                { label: "Email", value: "info@eliteeventimages.com", href: "mailto:info@eliteeventimages.com" },
                { label: "Service Area", value: `${settings.city} & Surrounding Areas` },
                ...(settings.address ? [{ label: "Address", value: settings.address }] : []),
                { label: "Response Time", value: "Typically within 1–4 hours" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#7044c5]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7044c5]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#222039] text-sm">{item.label}</p>
                    {item.href
                      ? <a href={item.href} className="text-[#6941b7] hover:underline">{item.value}</a>
                      : <p className="text-[#57556d]">{item.value}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-[#7044c5]/10 border border-[#a3a3a3]/20 rounded-2xl p-6 text-[#222039]">
              <p className="font-bold mb-2 text-[#6941b7]">Pro Tip</p>
              <p className="text-[#57556d] text-sm leading-relaxed">
                Weekends book fast — especially May through October. Check our{" "}
                <a href="/booking" className="text-[#6941b7] hover:underline">availability calendar</a>{" "}
                and send us an inquiry about your date.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#dedbea] rounded-2xl p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

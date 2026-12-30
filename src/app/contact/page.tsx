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

type ContactIconName = "email" | "area" | "address" | "time";

function ContactIcon({ name }: { name: ContactIconName }) {
  const paths = {
    email: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
    area: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
    address: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    time: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  };
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7044c5]/10 text-[#6941b7]" aria-hidden="true">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
    </span>
  );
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
                { icon: "email" as const, label: "Email", value: "info@eliteeventimages.com", href: "mailto:info@eliteeventimages.com" },
                { icon: "area" as const, label: "Service Area", value: `${settings.city} & Surrounding Areas` },
                ...(settings.address ? [{ icon: "address" as const, label: "Address", value: settings.address }] : []),
                { icon: "time" as const, label: "Response Time", value: "Typically within 1–4 hours" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <ContactIcon name={item.icon} />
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

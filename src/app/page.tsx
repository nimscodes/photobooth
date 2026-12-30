import Link from "next/link";
import Image from "next/image";
import RollingGallery from "@/components/RollingGallery";
import FeatureIcon from "@/components/FeatureIcon";
import { fetchSanity } from "../../sanity/lib/client";
import TestimonialCarousel from "@/components/TestimonialCarousel";

const DEFAULT_FEATURES = [
  { icon: "📸", title: "Digital Photo Booth", description: "A fun photo booth experience with unlimited sessions." },
  { icon: "📱", title: "Digital Sharing", description: "Guests can share their photos digitally." },
  { icon: "🖨️", title: "On-Site Printing", description: "Prints are available with select package tiers." },
  { icon: "✨", title: "Personalized Templates", description: "Choose a photo template customized for your event." },
  { icon: "🖼️", title: "Online Gallery", description: "An online gallery is included with select package tiers." },
  { icon: "👤", title: "Professional Attendant", description: "Our attendant manages everything so you can enjoy your event stress-free." },
];

const DEFAULT_STEPS = [
  { step: "01", title: "Pick a Package", description: "Browse our packages and choose the one that fits your event and budget." },
  { step: "02", title: "Book Your Date", description: "Fill out our simple booking form and reserve your date in minutes." },
  { step: "03", title: "We Handle the Rest", description: "We arrive early, set up everything, and make sure your guests have a blast." },
];

const DEFAULT_ABOUT = {
  heading: "Photo Booth Experiences Made for Your Best Moments",
  paragraph1: "Elite Event Images brings modern photo booth experiences to weddings, birthdays, corporate events, and celebrations across the DFW Metroplex.",
  paragraph2: "From polished setups to easy digital sharing, we make it simple for guests to join in and take home a memory of your event.",
  paragraph3: "Our team handles the details so you can enjoy the celebration.",
};

const DEFAULT_HERO = {
  headline: "Luxury Photo Booth Experiences for Unforgettable Events",
  subtext: "Modern photo booth rentals for weddings, birthdays, corporate events, and celebrations across the DFW Metroplex and Surrounding Areas.",
  stat1Value: "500+", stat1Label: "Events Captured",
  stat2Value: "5.0★", stat2Label: "Average Rating",
  stat3Value: "10K+", stat3Label: "Memories Made",
};

const DEFAULT_CTA = {
  heading: "Ready to Make Your Event Unforgettable?",
  subtext: "Dates fill up fast — especially for weekends and holidays. Reserve yours today.",
};

const DEFAULT_TESTIMONIALS = [
  { _id: "t1", name: "Ashley & Marcus W.", eventLabel: "Wedding · Fort Worth, TX", quote: "Elite Event Images made our wedding reception absolutely unforgettable. Every single guest used the photo booth — even our grandparents! The attendant was so professional and kept the line moving all night.", rating: 5 },
  { _id: "t3", name: "James K.", eventLabel: "Corporate Event · Arlington, TX", quote: "We used Elite Event Images for our company holiday party and it elevated the entire event. The custom branded overlays with our logo looked sharp, and instant digital sharing meant employees were posting on LinkedIn within minutes.", rating: 5 },
  { _id: "t4", name: "Destiny R.", eventLabel: "Birthday Party · Haslet, TX", quote: "Booked the Spotlight package for my 30th and it was worth every penny. The backdrop was stunning, the props were fun and on-theme, and the QR code sharing was so seamless. My friends are still talking about it weeks later!", rating: 5 },
  { _id: "t5", name: "The Nguyen Family", eventLabel: "Quinceañera · North Richland Hills, TX", quote: "From the moment I reached out, the communication was excellent. They arrived early, set up quickly, and our guests absolutely loved every minute. The online gallery was delivered the next day.", rating: 5 },
  { _id: "t6", name: "Michelle P.", eventLabel: "Baby Shower · Southlake, TX", quote: "Such a wonderful experience from start to finish. The attendant was sweet, patient with the little ones, and kept everything running perfectly. The photos came out beautiful and every mom left with a special memory.", rating: 5 },
];

export const revalidate = 60;

export default async function Home() {
  const [homePage, testimonials, gallery] = await Promise.all([
    fetchSanity<{ hero?: typeof DEFAULT_HERO; about?: typeof DEFAULT_ABOUT; cta?: typeof DEFAULT_CTA; features?: typeof DEFAULT_FEATURES; howItWorks?: typeof DEFAULT_STEPS }>(
      `*[_type == "homePage"][0]{ hero, about, cta, features, howItWorks }`,
      {}
    ),
    fetchSanity<typeof DEFAULT_TESTIMONIALS>(
      `*[_type == "testimonial" && featured != false] | order(order asc)[0...6]{ _id, name, eventLabel, quote, rating }`,
      DEFAULT_TESTIMONIALS
    ),
    fetchSanity<{ _id: string; url: string; caption?: string }[]>(
      `*[_type == "galleryPhoto" && defined(image.asset)] | order(order asc){ _id, "url": image.asset->url, caption }`,
      []
    ),
  ]);

  const hero = { ...DEFAULT_HERO, ...homePage?.hero };
  const about = { ...DEFAULT_ABOUT, ...homePage?.about };
  const cta = { ...DEFAULT_CTA, ...homePage?.cta };
  const availableFeatures = homePage?.features?.filter((feature) =>
    !/(?:360|iPad|glam(?:our)?\s+booth)/i.test(`${feature.title} ${feature.description}`)
  ) ?? [];
  const features = availableFeatures.length ? availableFeatures : DEFAULT_FEATURES;
  const steps = homePage?.howItWorks?.length ? homePage.howItWorks : DEFAULT_STEPS;
  const testimonialList = (testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS)
    .filter((testimonial) => !/360\s*(?:video\s*)?booth/i.test(`${testimonial.eventLabel} ${testimonial.quote}`));

  return (
    <>
      {/* Hero */}
      <section className="relative bg-white text-[#222039] overflow-hidden">
        <div className="hero-glow" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 text-center">
          <Image src="/logo-transparent.png" alt="Elite Event Images" width={640} height={530} priority className="mx-auto mb-7 h-auto w-32 sm:w-40 object-contain" />
          <p className="eyebrow mb-4">Photo booth experiences · DFW</p>
          <h1 className="mx-auto max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.055em] leading-[1.04] text-[#222039] mb-5">{hero.headline}</h1>
          <p className="text-[#57556d] text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">{hero.subtext}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/booking" className="brand-button px-8 py-4 rounded-full text-white font-semibold text-base transition-transform hover:-translate-y-0.5">
              Book Your Date →
            </Link>
            <Link href="/packages" className="px-8 py-4 rounded-full border border-[#d5d0e7] text-[#393451] bg-white/80 font-semibold text-base hover:border-[#7044c5] transition-colors">
              View Packages
            </Link>
          </div>
          {gallery.length > 0 && <RollingGallery photos={gallery} />}
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-20 text-[#222039]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-3">About Elite Event Images</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">{about.heading}</h2>
          <div className="space-y-4 text-[#57556d] leading-relaxed max-w-3xl mx-auto">
            {about.paragraph1 && <p>{about.paragraph1}</p>}
            {about.paragraph2 && <p>{about.paragraph2}</p>}
            {about.paragraph3 && <p>{about.paragraph3}</p>}
          </div>
          <Link href="/about" className="inline-block mt-8 text-[#6941b7] font-semibold hover:text-[#222039] transition-colors">
            More About Us →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#f7f7fc] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-2">Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222039]">Everything You Need for the Perfect Event</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(f => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-[#e7e5f0] hover:border-[#b8a1ed]/20 transition-colors">
                <FeatureIcon title={f.title} />
                <h3 className="font-bold text-[#222039] text-lg mb-2">{f.title}</h3>
                <p className="text-[#57556d] text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-2">Simple Process</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#222039]">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {steps.map(s => (
              <div key={s.step} className="text-center">
                <div className="text-5xl font-black text-[#6941b7]/20 mb-3">{s.step}</div>
                <h3 className="font-bold text-xl text-[#222039] mb-2">{s.title}</h3>
                <p className="text-[#57556d] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#f7f7fc] py-20 text-[#222039]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#6941b7] text-sm font-semibold tracking-widest uppercase mb-2">Client Love</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">What Our Clients Are Saying</h2>
            <div className="flex justify-center gap-0.5 mt-3">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-[#6941b7]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-[#57556d] text-sm mt-2">5.0 average · 100+ happy clients</p>
          </div>
          <TestimonialCarousel testimonials={testimonialList} />
          <div className="text-center mt-10">
            <Link href="/booking" className="inline-block px-8 py-4 rounded-full bg-[#7044c5] text-white font-bold hover:bg-[#5933a8] transition-colors">
              Book Your Event →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="brand-band py-16 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">{cta.heading}</h2>
          <p className="text-white/85 text-lg mb-8">{cta.subtext}</p>
          <Link href="/booking" className="px-10 py-4 rounded-full bg-white text-[#222039] font-bold text-base hover:bg-white/90 transition-colors">
            Check Availability &amp; Book →
          </Link>
        </div>
      </section>
    </>
  );
}

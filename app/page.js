import Hero from '@/components/sections/Hero';
import Marquee from '@/components/ui/Marquee';
import Intro from '@/components/sections/Intro';
import SelectedWork from '@/components/sections/SelectedWork';
import ServicesOverview from '@/components/sections/ServicesOverview';
import Statement from '@/components/sections/Statement';
import Approach from '@/components/sections/Approach';
import Audiences from '@/components/sections/Audiences';
import FaqSection from '@/components/sections/FaqSection';
import ContactCta from '@/components/sections/ContactCta';
import { tickerWords, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: null,
  description: site.description,
  path: '/'
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={tickerWords} className="ticker" label="Our capabilities" />
      <Intro />
      <SelectedWork />
      <ServicesOverview />
      <Statement />
      <Approach />
      <Audiences />
      <FaqSection />
      <ContactCta />
    </>
  );
}

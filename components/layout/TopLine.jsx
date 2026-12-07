import Marquee from '@/components/ui/Marquee';
import { toplineWords } from '@/data/site';

export default function TopLine() {
  return <Marquee items={toplineWords} className="topline" label="Agency statement" repeat={3} />;
}

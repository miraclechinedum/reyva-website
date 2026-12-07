import BrandMark from '@/components/ui/BrandMark';

export default function Loading() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <BrandMark className="loading-mark" />
      <span>Loading…</span>
    </div>
  );
}

import { asset } from "@/lib/format";

/* Ảnh có fallback: src rỗng → khung placeholder */
export default function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  if (!src) {
    return (
      <div className={`photo-placeholder ${className}`} aria-label={alt}>
        <span>♡</span>
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(src)} alt={alt} className={className} loading="lazy" decoding="async" />;
}

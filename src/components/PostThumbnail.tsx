import Image from 'next/image';

const ALLOWED_OPTIMIZED_HOSTS = new Set([
  'img.youtube.com',
  'i.ytimg.com',
]);

function isOptimizedHost(src: string): boolean {
  try {
    const { hostname } = new URL(src);
    return ALLOWED_OPTIMIZED_HOSTS.has(hostname) || hostname.endsWith('.supabase.co');
  } catch {
    return false;
  }
}

interface PostThumbnailProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function PostThumbnail({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 33vw',
  priority = false,
  className = '',
}: PostThumbnailProps) {
  if (isOptimizedHost(src)) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-gray-950">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-gray-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${className}`}
      />
    </div>
  );
}

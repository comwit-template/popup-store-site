import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'

/** 자르지 않은 사진. 자리는 원본 비율대로 미리 잡는다. */
export function Picture({
  photo,
  alt,
  eager,
  sizes,
  className,
}: {
  photo: ImageAsset
  alt: string
  eager?: boolean
  /** 화면에 나오는 폭. 작은 사진과 큰 사진 가운데 맞는 쪽을 받는다. */
  sizes: string
  className?: string
}) {
  const small = Math.round((720 * photo.width) / Math.max(photo.width, photo.height))
  return (
    <img
      src={photo.url}
      srcSet={photo.thumb ? `${photo.thumb} ${small}w, ${photo.url} ${photo.width}w` : undefined}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={cn('block', className)}
    />
  )
}

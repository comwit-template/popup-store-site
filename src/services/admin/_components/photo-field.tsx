'use client'

import { useRef } from 'react'
import { ImagePlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { ImageAsset } from '@/lib/image'
import { cn } from '@/lib/utils'
import { useMedia } from '@/services/admin/state/media'

const shapes = {
  wide: 'aspect-[3/2]',
  tall: 'aspect-[4/5]',
  object: 'aspect-[3/5]',
  square: 'aspect-square',
  share: 'aspect-[1200/630]',
}

/** 사진을 누르면 바꾼다. 고르자마자 줄여서 올린다. */
export function PhotoField({
  label,
  image,
  shape = 'wide',
  className,
  onChange,
  onClear,
}: {
  label: string
  image: ImageAsset | null
  /** 화면에 나오는 비율에 가까운 칸. 사진은 자르지 않고 다 보여 준다. */
  shape?: keyof typeof shapes
  className?: string
  onChange(image: ImageAsset): void
  /** 없어도 되는 사진이면 뺄 수 있다. */
  onClear?(): void
}) {
  const input = useRef<HTMLInputElement>(null)
  const media = useMedia((state) => ({ uploading: state.uploading, actions: state.actions }))
  return (
    <div className={className}>
      <Button
        variant="plain"
        size="none"
        aria-label={`${label} ${image ? '바꾸기' : '넣기'}`}
        disabled={media.uploading > 0}
        className={cn(
          'group relative w-full overflow-hidden rounded-control bg-muted',
          shapes[shape],
          !image && 'border border-dashed border-input',
        )}
        onClick={() => input.current?.click()}
      >
        {image ? (
          <img
            src={image.thumb ?? image.url}
            alt={label}
            width={image.width}
            height={image.height}
            className="size-full object-contain"
          />
        ) : null}
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-label font-semibold',
            image &&
              'absolute inset-x-0 bottom-0 justify-center bg-primary/85 py-1.5 text-primary-foreground lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100',
          )}
        >
          <ImagePlusIcon className="size-4" />
          {media.uploading ? '올리는 중…' : image ? '바꾸기' : '사진 넣기'}
        </span>
      </Button>
      {image && onClear ? (
        <Button variant="ghost" size="sm" className="mt-1" onClick={onClear}>
          사진 빼기
        </Button>
      ) : null}
      <Input
        ref={input}
        type="file"
        accept="image/*"
        bare
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={async (event) => {
          const field = event.currentTarget
          const file = field.files?.[0]
          const uploaded = file ? await media.actions.upload(file) : null
          field.value = ''
          if (uploaded) onChange(uploaded)
        }}
      />
    </div>
  )
}

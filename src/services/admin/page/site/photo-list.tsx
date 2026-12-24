'use client'

import { ArrowLeftIcon, ArrowRightIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import type { ImageAsset } from '@/lib/image'
import { PhotoField } from '@/services/admin/_components'

/** 공간 사진. 첫 사진이 크게 나오고 나머지는 옆으로 이어진다. */
export function PhotoList({
  photos,
  max,
  onChange,
}: {
  photos: ImageAsset[]
  max: number
  onChange(photos: ImageAsset[]): void
}) {
  function move(index: number, to: number) {
    const next = [...photos]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {photos.map((photo, index) => (
        <div key={photo.url + index}>
          <PhotoField
            label={`사진 ${index + 1}`}
            image={photo}
            onChange={(image) => onChange(photos.map((item, i) => (i === index ? image : item)))}
          />
          <div className="flex">
            <Button
              variant="ghost"
              size="icon"
              aria-label={`사진 ${index + 1} 앞으로`}
              disabled={index === 0}
              onClick={() => move(index, index - 1)}
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`사진 ${index + 1} 뒤로`}
              disabled={index === photos.length - 1}
              onClick={() => move(index, index + 1)}
            >
              <ArrowRightIcon />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="ml-auto"
              aria-label={`사진 ${index + 1} 빼기`}
              onClick={() => onChange(photos.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </div>
        </div>
      ))}
      {photos.length < max ? (
        <PhotoField
          label="새 사진"
          image={null}
          onChange={(image) => onChange([...photos, image])}
        />
      ) : null}
    </div>
  )
}

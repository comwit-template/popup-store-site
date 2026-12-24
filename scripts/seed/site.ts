import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository } from '../../src/server/repository'

const { content } = sampleData

const isPhoto = (value: object): value is ImageAsset => 'url' in value && 'width' in value

/** 내용 안의 사진을 모두 찾아 바꾼다. 구간을 더해도 이 파일은 고치지 않는다. */
function replacePhotos<T>(value: T, change: (photo: ImageAsset) => ImageAsset): T {
  if (Array.isArray(value)) return value.map((item) => replacePhotos(item, change)) as T
  if (typeof value !== 'object' || value === null) return value
  if (isPhoto(value)) return change(value) as T
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, replacePhotos(item, change)]),
  ) as T
}

/** 견본이 쓰는 사진. 키는 `/site/fri.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const files: Record<string, string> = {}
  replacePhotos(content, (photo) => {
    files[photo.url] = `public${photo.url}`
    return photo
  })
  return files
}

/** 행사 내용을 DB로 옮긴다. 이미 옮긴 내용이 있으면 관리자가 고쳤을 수 있으므로 그대로 둔다. */
export async function seedSite(photos: Record<string, ImageAsset>) {
  if ((await siteRepository.find()) !== null) return { siteKept: true }
  await siteRepository.save(
    replacePhotos<SiteContent>(content, (photo) => photos[photo.url]),
  )
  return { siteKept: false }
}

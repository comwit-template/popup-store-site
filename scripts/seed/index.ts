import 'server-only'
import { uploadPhotos } from './images'
import { samplePhotos, seedSite } from './site'

try {
  const photos = await uploadPhotos(samplePhotos(), '.agents/state/seed-photos.json')
  const { siteKept } = await seedSite(photos)
  console.log(
    siteKept
      ? '저장된 행사 내용이 있어 그대로 두었습니다.'
      : `행사 내용과 사진 ${Object.keys(photos).length}장을 옮겼습니다.`,
  )
} catch (error) {
  console.error(
    '견본을 옮기지 못했습니다. DB와 저장소 연결, 마이그레이션을 확인한 뒤 다시 실행하세요. 이미 올린 사진은 건너뜁니다.',
  )
  // DB 오류에는 연결 정보가 섞일 수 있어 종류만 남긴다.
  console.error(error instanceof Error ? error.name : 'UnknownError')
  process.exitCode = 1
}

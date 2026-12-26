'use client'

import Link from 'next/link'
import { CopyIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { copyText } from '@/lib/copy-text'
import { siteCopy } from '@/lib/site'
import { Picture, useContent } from '@/services/app/_components'
import styles from './home.module.css'

/** 열쇠 값 없이 여는 지도. 주소로 찾아 각 지도의 길찾기로 이어진다. */
const maps = (address: string) => {
  const query = encodeURIComponent(address)
  return [
    ['카카오맵', `https://map.kakao.com/link/search/${query}`],
    ['네이버 지도', `https://map.naver.com/p/search/${query}`],
    ['구글 지도', `https://www.google.com/maps/search/?api=1&query=${query}`],
  ]
}

export function PlaceSection() {
  const { place } = useContent()
  const [front, ...rest] = place.photos
  return (
    <>
      <div className={styles.place} data-photo={front !== undefined}>
        <div>
          <h2>{siteCopy.sections.place}</h2>
          <p className={styles.where}>{place.name}</p>
          <div className={styles.address}>
            <address>{place.address}</address>
            <Button
              variant="plain"
              size="none"
              aria-label="주소 복사하기"
              onClick={() => copyText(place.address, '행사장 주소를 복사했습니다.')}
            >
              <CopyIcon />
            </Button>
          </div>
          <div className={styles.maps}>
            {maps(place.address).map(([label, href]) => (
              <Link key={label} href={href} prefetch={false} target="_blank" rel="noopener noreferrer">
                {label}
              </Link>
            ))}
          </div>
          {place.guides.length ? (
            <dl className={styles.rows}>
              {place.guides.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.body}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        {front ? (
          <picture>
            {place.tall ? (
              <source
                media="(max-width: 699px)"
                srcSet={place.tall.url}
                width={place.tall.width}
                height={place.tall.height}
              />
            ) : null}
            <Picture photo={front} alt={place.name} sizes="(min-width: 900px) 60vw, 100vw" />
          </picture>
        ) : null}
      </div>
      {rest.length ? (
        <div className={styles.views} role="group" aria-label="공간 사진" tabIndex={0}>
          {rest.map((photo, index) => (
            <Picture
              key={photo.url}
              photo={photo}
              alt={`공간 사진 ${index + 1}`}
              sizes="(min-width: 900px) 34vw, 86vw"
            />
          ))}
        </div>
      ) : null}
    </>
  )
}

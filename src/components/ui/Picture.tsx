import { useText } from '../../context/preferences'
import type { ImageAsset } from '../../types'
export const asset = (path: string) => import.meta.env.BASE_URL + path
export function Picture({ image, position }: { image: ImageAsset; position?: string }) {
  const { translate } = useText()
  const alt = translate(image.alt)
  return (
    <img
      lang={alt.lang}
      alt={alt.text}
      width={image.width}
      height={image.height}
      src={asset(image.src)}
      srcSet={
        image.small
          ? asset(image.small) + ' 640w, ' + asset(image.src) + ' ' + image.width + 'w'
          : undefined
      }
      sizes="(max-width: 760px) 95vw, (max-width: 1400px) 44vw, 600px"
      loading={position ? 'eager' : 'lazy'}
      fetchPriority={position ? 'high' : 'auto'}
      style={{ objectPosition: position }}
    />
  )
}

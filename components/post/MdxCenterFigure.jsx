import MdxImageLightbox from '@/components/post/MdxImageLightbox';
import SketchImageFrame from '@/components/post/SketchImageFrame';
import styles from './MdxCenterFigure.module.css';

/**
 * MDX: centered sketch-framed image, optional caption, click-to-enlarge lightbox.
 * Optional `stamp` src overlays an image on the top-right corner (same look as MdxPostVideo).
 * Optional `href` wraps the framed image in a link instead of the lightbox.
 *
 * @param {'default' | 'large'} [size] large = wider frame and taller image cap
 */
export default function MdxCenterFigure({
  src,
  alt,
  caption,
  priority = false,
  size = 'default',
  stamp,
  stampAlt,
  href,
}) {
  if (!src || typeof src !== 'string') return null;

  const rootClass =
    size === 'large'
      ? `${styles.root} ${styles.rootLarge}`
      : styles.root;
  const frameVariant = size === 'large' ? 'stackLarge' : 'stack';

  const framed = (
    <SketchImageFrame
      variant={frameVariant}
      src={src}
      alt={alt ?? ''}
      priority={priority}
    />
  );

  return (
    <figure className={rootClass}>
      <div className={styles.frameWrap}>
        {href ? (
          <a
            href={href}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            {framed}
          </a>
        ) : (
          <MdxImageLightbox src={src} alt={alt ?? ''}>
            {framed}
          </MdxImageLightbox>
        )}
        {stamp && (
          <img
            src={stamp}
            alt={stampAlt ?? ''}
            className={styles.stamp}
            aria-hidden="true"
          />
        )}
      </div>
      {caption ? (
        <figcaption className={styles.caption}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}

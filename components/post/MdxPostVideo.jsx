'use client';

import { useCallback, useRef } from 'react';
import SketchBox from '@/components/ui/SketchBox';
import VideoPlayer from '@/components/post/VideoPlayer';
import styles from './MdxPostVideo.module.css';
import asideStyles from './MdxMediaAside.module.css';
import dialogStyles from './MdxImageLightbox.module.css';

/**
 * MDX: post video (BLOG_STANDARDS: loop, muted, scroll-into-view play).
 * Optional `stamp` src overlays an image on the top-right corner.
 * Optional `href` wraps the player so the framed video is a link (e.g. to the live site).
 * Optional `lightbox` opens the video full-size in a dialog on click.
 * Reuses the MdxImageLightbox dialog styles for visual consistency.
 *
 * With `side`, the video floats beside its MDX children (prose) like MdxMediaAside;
 * optional `caption` renders under the video.
 *
 * @param {'default' | 'small'} [size] small caps the width (ignored when `side` is set)
 * @param {'right' | 'left'} [side] floats the video at half column width beside children
 */
export default function MdxPostVideo({
  src,
  poster,
  stamp,
  stampAlt,
  href,
  size,
  lightbox = false,
  side,
  caption,
  children,
}) {
  const dialogRef = useRef(null);

  const open = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const onTriggerKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    },
    [open]
  );

  if (!src || typeof src !== 'string') return children ?? null;

  const frame = (
    <SketchBox
      className={styles.frame}
      contentClassName={styles.inner}
      transparentSketchFill
    >
      <VideoPlayer src={src} poster={poster} />
    </SketchBox>
  );

  const framed = lightbox ? (
    <>
      <div
        className={dialogStyles.trigger}
        onClick={open}
        onKeyDown={onTriggerKeyDown}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-label="Play video larger"
      >
        {frame}
      </div>
      <dialog
        ref={dialogRef}
        className={dialogStyles.dialog}
        aria-label="Enlarged video"
      >
        <div
          className={dialogStyles.dialogFill}
          onClick={close}
          role="presentation"
        >
          <div
            className={dialogStyles.dialogInner}
            onClick={(e) => e.stopPropagation()}
            role="presentation"
          >
            <button
              type="button"
              className={dialogStyles.close}
              onClick={close}
              aria-label="Close enlarged video"
            >
              Close
            </button>
            <VideoPlayer src={src} poster={poster} className={styles.dialogVideo} />
          </div>
        </div>
      </dialog>
    </>
  ) : (
    frame
  );

  const body = href ? (
    <a
      href={href}
      className={styles.link}
      target="_blank"
      rel="noopener noreferrer"
    >
      {framed}
    </a>
  ) : (
    framed
  );

  if (side) {
    const sideClass =
      side === 'left' ? asideStyles.mediaLeft : asideStyles.mediaRight;
    return (
      <div className={asideStyles.root}>
        <div className={asideStyles.aside}>
          <figure
            className={`${asideStyles.media} ${sideClass} ${styles.mediaHalf}`}
          >
            {body}
            {stamp && (
              <img
                src={stamp}
                alt={stampAlt ?? ''}
                className={styles.stamp}
                aria-hidden="true"
              />
            )}
            {caption ? (
              <figcaption className={asideStyles.caption}>
                {caption}
              </figcaption>
            ) : null}
          </figure>
          <div className={asideStyles.prose}>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={
        size === 'small' ? `${styles.root} ${styles.small}` : styles.root
      }
    >
      {body}
      {stamp && (
        <img
          src={stamp}
          alt={stampAlt ?? ''}
          className={styles.stamp}
          aria-hidden="true"
        />
      )}
    </div>
  );
}

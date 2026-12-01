import PostShell from '@/components/post/PostShell';
import styles from './layout.module.css';

/**
 * Citizen Health: sketch panel frame for the post body.
 * Site chrome (header + nav) lives in `app/(site)/layout.jsx` via `SiteBlogChrome`.
 * `title` and `date` come from meta.json (passed by the dynamic post page).
 */
export default function PostLayout({ children, title, date }) {
  return (
    <PostShell title={title} date={date} className={styles.post}>
      {children}
    </PostShell>
  );
}

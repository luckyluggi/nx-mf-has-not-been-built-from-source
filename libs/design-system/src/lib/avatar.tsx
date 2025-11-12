import styles from './avatar.module.css';

export function Avatar({children}: {children: React.ReactNode}) {
  return (
    <span className={styles['avatar']}>
      {children}
    </span>
  );
}

export default Avatar;




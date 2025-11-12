import styles from './applicationLayout.module.css';

export function ApplicationLayout({children, topbarLeft, topbarRight}: {children: React.ReactNode, topbarLeft: React.ReactNode, topbarRight: React.ReactNode}) {
  return (
    <div className={styles['applicationLayout']}>
      <header className={`${styles['applicationLayoutHeader']} flex justify-between items-center`}>
        <div>{topbarLeft}</div>
        <div>{topbarRight}</div>
      </header>
      <div className={styles['applicationLayoutMain']}>
        {children}
      </div>
    </div>
  );
}

export default ApplicationLayout;

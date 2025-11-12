import { Outlet } from "react-router-dom";
import styles from './listLayout.module.css';

export function ListLayout({sidebarContent}: {sidebarContent: React.ReactNode}) {
  return (
    <div className={styles['listLayout']}>
      <aside className={styles['listLayoutSidebar']}>
        {sidebarContent}
      </aside>
      <main className={styles['listLayoutMain']}>
        <Outlet />
      </main>
    </div>
  );
}

export default ListLayout;

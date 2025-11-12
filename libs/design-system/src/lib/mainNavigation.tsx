import { Link } from "react-router-dom";
import styles from './mainNavigation.module.css';

export interface MainNavigationProps {
  navigationItems: {
    label: string;
    href: string;
  }[];
}
export function MainNavigation({navigationItems}: MainNavigationProps) {
  return (
    <nav className={styles['mainNavigation']}>
      {navigationItems.length > 0 ? (
        <ul className={styles['mainNavigationList']}>
          {navigationItems.map((item) => (
            <li className={styles['mainNavigationItem']} key={item.href}>
              <Link className={styles['mainNavigationLink']} to={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  );
}

export default MainNavigation;

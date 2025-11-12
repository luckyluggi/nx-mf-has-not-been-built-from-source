import { UserAvatar } from '@org/auth';
import { Clock, MainNavigation, ApplicationLayout } from '@org/design-system';
import { Outlet } from 'react-router-dom';

export function Layout() {

  const topbarLeft = <MainNavigation navigationItems={[{label: 'Home', href: '/'}, {label: 'Shop', href: '/shop'}, {label: 'Todo', href: '/todo'}]} />;
  
  const TopbarRight = () => {
    return (
      <>
        <Clock />
        <UserAvatar />
      </>
    );
  }

  return (
    <ApplicationLayout
      topbarLeft={topbarLeft}
      topbarRight={<TopbarRight />}
    >
        <Outlet />
    </ApplicationLayout>
  );
}

export default Layout;

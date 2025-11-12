import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <>
      <header>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/todo">Todo</Link></li>
        </ul>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;

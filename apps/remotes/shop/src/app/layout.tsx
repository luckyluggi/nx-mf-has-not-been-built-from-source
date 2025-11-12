import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <>
      <aside>
        <ul>
          <li><Link to="products/1">Product 1</Link></li>
          <li><Link to="products/2">Product 2</Link></li>
          <li><Link to="products/3">Product 3</Link></li>
        </ul>
      </aside>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;

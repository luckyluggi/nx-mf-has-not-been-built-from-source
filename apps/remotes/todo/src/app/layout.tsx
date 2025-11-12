import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <>
      <aside>
        <ul>
          <li><Link to="todos/1">Todo 1</Link></li>
          <li><Link to="todos/2">Todo 2</Link></li>
          <li><Link to="todos/3">Todo 3</Link></li>
        </ul>
      </aside>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;

import { Link } from 'react-router-dom';
import { ListLayout } from '@org/design-system';

function SidebarContent() {
  return (
    <ul>
      <li><Link to="todos/1">Todo 1</Link></li>
      <li><Link to="todos/2">Todo 2</Link></li>
      <li><Link to="todos/3">Todo 3</Link></li>
    </ul>
  );
}

export function Layout() {
  return (
    <ListLayout sidebarContent={<SidebarContent />} />
  );
}

export default Layout;

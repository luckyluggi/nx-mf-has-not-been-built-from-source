import { Link } from 'react-router-dom';
import { ListLayout } from '@org/design-system';

function SidebarContent() {
  return (
    <ul>
      <li><Link to="products/1">Product 1</Link></li>
      <li><Link to="products/2">Product 2</Link></li>
      <li><Link to="products/3">Product 3</Link></li>
    </ul>
  );
};

export function Layout() {
  return (
    <ListLayout sidebarContent={<SidebarContent />} />
  );
}

export default Layout;

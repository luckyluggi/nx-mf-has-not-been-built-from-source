import * as React from 'react';
import { Route, Routes } from 'react-router-dom';
import BlogPage from './page';
import Layout from './layout';

const ShopRemote = React.lazy(
  () => import("shop/Module"),
);
const TodoRemote = React.lazy(
  () => import("todo/Module"),
);

export function App() {
  return (
    <React.Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<BlogPage />} />
          <Route path="shop/*" element={<ShopRemote />} />
          <Route path="todo/*" element={<TodoRemote />} />
        </Route>
      </Routes>
    </React.Suspense>
  );
}

export default App;

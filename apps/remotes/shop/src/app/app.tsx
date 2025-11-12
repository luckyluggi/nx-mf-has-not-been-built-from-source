import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import ShopPage from "./page";
import Layout from "./layout";
import ProductDetailPage from "./productDetailPage";

export function App() {
  return (
    <Routes>
        <Route path="/" element={<Layout />}>
            <Route index element={<ShopPage />} />
            <Route path="/products/:productId" element={<ProductDetailPage />} />
        </Route>
    </Routes>
  );
}

export default App;



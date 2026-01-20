import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductAdd from "./pages/ProductAdd";
import ProductEdit from "./pages/ProductEdit";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <div>
      <h1>Quản lý sản phẩm</h1>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add" element={<ProductAdd />} />
        <Route path="/edit/:id" element={<ProductEdit />} />
        <Route path="/detail/:id" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}
export default App;

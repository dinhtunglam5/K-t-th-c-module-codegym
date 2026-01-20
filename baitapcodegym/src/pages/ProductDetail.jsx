import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <p><strong>Tên sản phẩm:</strong> {product.name}</p>
      <p><strong>Giá:</strong> {product.price}</p>
      <p><strong>Mô tả:</strong> {product.description}</p>
      <button onClick={() => navigate("/")}>Trở lại</button>
    </div>
  );
}
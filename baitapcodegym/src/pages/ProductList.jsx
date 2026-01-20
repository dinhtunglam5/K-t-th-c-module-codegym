import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios.get("http://localhost:3000/products")
      .then(res => setProducts(res.data));
  };

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xoá sản phẩm này không?")) { 
      axios.delete(`http://localhost:3000/products/${id}`)
        .then(() => {
          alert("Xoá thành công!");
          fetchProducts();
        });
    }
  };

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <Link to="/add"><button>Thêm mới</button></Link> 

      <table border="1" cellPadding="10" style={{ marginTop: 15, width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>#</th> 
            <th>Tên sản phẩm</th>
            <th>Mô tả</th>
            <th>Giá</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <tr key={p.id}>
              <td>{index + 1}</td>
              <td>
                <Link to={`/detail/${p.id}`}>{p.name}</Link> 
              </td>
              <td>{p.description}</td> 
              <td>{p.price}</td>
              <td>
                <Link to={`/edit/${p.id}`}>Sửa</Link> | {" "}
                <button onClick={() => handleDelete(p.id)} style={{color: 'red', cursor: 'pointer', border: 'none', background: 'none', textDecoration: 'underline'}}>Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
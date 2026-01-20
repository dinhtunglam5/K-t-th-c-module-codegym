import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductAdd() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const save = async () => {
    if (!name || !price || !description) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/products", {
        name: name,
        price: Number(price), 
        description: description
      });
      if (response.status === 201 || response.status === 200) {
        alert("Thêm sản phẩm thành công!");
        navigate("/");
      }
    } catch (error) {
      console.error("Lỗi gửi dữ liệu:", error);
      alert("Không thể kết nối tới Server (Hãy chạy json-server)!");
    }
  };

return (
  <div>
    <h2>Thêm sản phẩm mới</h2>
    <div className="form-group"> 
      <label>Tên sản phẩm:</label>
      <input value={name} onChange={e => setName(e.target.value)} />
    </div>
    
    <div className="form-group">
      <label>Giá:</label>
      <input type="number" value={price} onChange={e => setPrice(e.target.value)} />
    </div>

    <div className="form-group">
      <label>Mô tả:</label>
      <textarea value={description} onChange={e => setDescription(e.target.value)} />
    </div>

    <button onClick={save}>Thêm</button>
    <button onClick={() => navigate("/")}>Trở lại</button>
  </div>
);
}
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`)
      .then(res => {
        setName(res.data.name);
        setPrice(res.data.price);
        setDescription(res.data.description);
      });
  }, [id]);

  const update = () => {
    axios.put(`http://localhost:3000/products/${id}`, {
      name,
      price: Number(price),
      description
    }).then(() => {
      alert("Cập nhật thành công!"); 
      navigate("/");
    });
  };

  return (
    <div>
      <h2>Cập nhật sản phẩm</h2>
      <div>
        <label>Tên sản phẩm:</label>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div>
        <label>Giá:</label>
        <input type="number" value={price} onChange={e => setPrice(e.target.value)} />
      </div>
      <div>
        <label>Mô tả:</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
      </div>
      <button onClick={update}>Sửa</button>
      <button onClick={() => navigate("/")} style={{marginLeft: 10}}>Trở lại</button>
    </div>
  );
}
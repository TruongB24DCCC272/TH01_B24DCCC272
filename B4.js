
import React, { useState } from "react";
const productRowStyle = {
  padding: "20px 0",          
  color: "#333333",           
  textAlign: 'center'         
};

const buttonStyle = {
  backgroundColor: "#007bff", 
  color: "white",            
  border: "none",
  padding: "8px 15px",
  cursor: "pointer",
  borderRadius: "3px",
  marginTop: "10px"            
};


const headerStyle = {
  color: "#333333",            
  padding: "20px 0",
  marginBottom: "0",           
  textAlign: 'center',         
  borderBottom: "1px solid #ccc" 
}


function ProductItem({ product, onAddToCart, isLast }) {
  
  const finalStyle = isLast 
    ? productRowStyle 
    : { ...productRowStyle, borderBottom: "1px solid #ccc" };

  return (
    <div style={finalStyle}>
      <h3>{product.name}</h3>
      <p>Giá: {product.price}đ</p>
      
      <button 
        onClick={() => onAddToCart(product)}
        style={buttonStyle} 
      >
        Thêm vào giỏ
      </button>
    </div>
  );
}

function Cart() {
  
  const products = [
    { id: 1, name: "Sản phẩm A", price: 100 },
    { id: 2, name: "Sản phẩm B", price: 200 },
    { id: 3, name: "Sản phẩm C", price: 300 },
  ];
  const [cart, setCart] = useState([]);
  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (

    <div style={{ padding: '0 20px', fontFamily: 'Arial, sans-serif', backgroundColor: 'white' }}>
      
      <h2 style={headerStyle}>
        4 Giỏ hàng: {totalItems} sản phẩm, tổng tiền: {totalPrice}đ
      </h2>
      

      {products.map((p, index) => (
        <ProductItem 
          key={p.id} 
          product={p}             
          onAddToCart={addToCart} 
          isLast={index === products.length - 1} 
        />
      ))}
    </div>
  );
}

export default Cart;
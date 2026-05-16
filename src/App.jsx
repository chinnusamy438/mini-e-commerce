import "./App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "./firebase";

function Navbar({ navigate }) {
  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <p>Hotline 24/7 - 088-24568945</p>

        <div className="top-right">
          <span>Track Order</span>
          <span>USD</span>
          <span>Eng</span>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="navbar2">
        <h2 className="logo">Snapcart</h2>

        <div className="menu">
          <p onClick={() => navigate("/home")}>Home</p>
          <p onClick={() => navigate("/products")}>Products</p>

          <p>Contact</p>
          <p>Login</p>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            className="search-box"
          />
          <button className="search-btn">Search</button>
        </div>

        <div className="cart">🛒 0</div>
      </div>
    </>
  );
}

function RegisterPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registration Success");

      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="main">
      <div className="login-container">
        {/* LEFT SIDE */}
        <div className="left-side">
          <img
            className="hero-product"
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            alt="register"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="right-side">
          {/* SKIP BUTTON (TOP RIGHT) */}
          <button
            onClick={() => navigate("/login")}
            style={{
              position: "absolute",
              top: "20px",
              right: "30px",
              padding: "8px 15px",
              borderRadius: "20px",
              border: "none",
              background: "#2563eb",
              color: "white",
            }}
          >
            Skip
          </button>

          <h1>REGISTER</h1>

          <div className="input-box">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="login-btn glow-btn" onClick={handleRegister}>
            REGISTER
          </button>
        </div>
      </div>
    </div>
  );
}

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login Success");

      navigate("/home");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="main">
      <div className="login-container">
        {/* LEFT SIDE */}
        <div className="left-side">
          <img
            className="hero-product"
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
            alt="laptop"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="right-side">
          <div className="login-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              width="50px"
              height="50px"
            >
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-4.4 0-8 2.2-8 5v3h16v-3c0-2.8-3.6-5-8-5z" />
            </svg>
          </div>

          <h1>LOGIN</h1>

          <div className="input-box">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="off"
            />
          </div>

          <p className="forgot">Forgot Password?</p>

          <button className="login-btn glow-btn" onClick={handleLogin}>
            LOGIN
          </button>

          <div className="socials">
            <button className="social-btn google">
              <img
                src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                alt="google"
              />
            </button>

            <button className="social-btn facebook">
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                alt="facebook"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* HOME PAGE */

function HomePage() {
  const [query, setQuery] = useState("");
  const products = [
    { id: 1, name: "Laptop", price: "₹59999" },
    { id: 2, name: "Headphone", price: "₹1999" },
    { id: 3, name: "Watch", price: "₹1499" },
    { id: 4, name: "Camera", price: "₹49999" },
  ];
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  const navigate = useNavigate();

  return (
    <div className="shop">
      {/* TOP BAR */}
      <div className="topbar">
        <p>Hotline 24/7 - 088-24568945</p>

        <div className="top-right">
          <span>Track Order</span>
          <span>USD</span>
          <span>Eng</span>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="navbar2">
        <h2 className="logo">Snapcart</h2>

        <div className="menu">
          <p>Home</p>
          <p onClick={() => navigate("/products")}>Products</p>
          <p>Contact</p>
          <p>Login</p>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search products..."
            className="search-box"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="search-btn">Search</button>
        </div>

        <div className="cart">🛒 0</div>
      </div>

      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <h1>Big Sale Offers</h1>
          <button>Shop Now</button>
        </div>

        <div className="hero-right">
          <img src="https://picsum.photos/400" />
        </div>
      </div>

      {/* PRODUCTS */}
      <h2 className="section-title">Best Seller</h2>

      <div className="products2">
        {filteredProducts.map((item) => (
          <div className="card2" key={item.id}>
            <img src={`https://picsum.photos/200?random=${item.id}`} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductsPage() {
  return (
    <div className="shop">
      <h2 className="section-title">All Products</h2>

      <div className="products2">
        <div className="card2">
          <img src="https://picsum.photos/200" />
          <h3>Laptop</h3>
          <p>₹59999</p>
        </div>

        <div className="card2">
          <img src="https://picsum.photos/201" />
          <h3>Mobile</h3>
          <p>₹19999</p>
        </div>

        <div className="card2">
          <img src="https://picsum.photos/202" />
          <h3>Watch</h3>
          <p>₹1499</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/home" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

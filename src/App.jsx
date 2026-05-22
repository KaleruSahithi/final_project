import { Routes, Route, Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    description: "Useful for coding, projects, browsing, online classes and daily work.",
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    description: "Useful for calls, internet, photos, videos and daily usage.",
  },
  {
    id: 3,
    name: "Watch",
    price: 3000,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    description: "Stylish watch suitable for daily wear and casual outfits.",
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">ShopEasy</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <div className="home">
      <h1>Welcome To ShopEasy</h1>
      <p>Simple React Shopping Project</p>
    </div>
  );
}

function Register() {
  const navigate = useNavigate();
  const [data, setData] = useState({ name: "", email: "", password: "" });

  function registerUser(e) {
    e.preventDefault();

    if (!data.name || !data.email || !data.password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));
    alert("Registration Successful");
    navigate("/login");
  }

  return (
    <div className="formContainer">
      <form className="formBox" onSubmit={registerUser}>
        <h2>Registration</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={data.name}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={data.email}
          onChange={(e) => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={data.password}
          onChange={(e) => setData({ ...data, password: e.target.value })}
        />

        <button>Register</button>

        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ email: "", password: "" });

  function loginUser(e) {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user")) || null;

    if (
      storedUser &&
      login.email === storedUser.email &&
      login.password === storedUser.password
    ) {
      alert("Login Successful");
      navigate("/products");
    } else {
      alert("Invalid Email Or Password");
    }
  }

  return (
    <div className="formContainer">
      <form className="formBox" onSubmit={loginUser}>
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={login.email}
          onChange={(e) => setLogin({ ...login, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={login.password}
          onChange={(e) => setLogin({ ...login, password: e.target.value })}
        />

        <button>Login</button>

        <p>
          New User? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

function Products() {
  const navigate = useNavigate();

  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added To Cart");
  }

  return (
    <div className="productPage">
      <h1>Products</h1>

      <button className="cartTopBtn" onClick={() => navigate("/cart")}>
        Go To Cart
      </button>

      <div className="productContainer">
        {products.map((item) => (
          <div
            className="card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(item);
              }}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added To Cart");
  }

  return (
    <div className="detailsPage">
      <div className="detailsCard">
        <img src={product.image} alt={product.name} />

        <div>
          <h1>{product.name}</h1>
          <h2>₹ {product.price}</h2>
          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>Add To Cart</button>
          <button onClick={() => navigate("/cart")}>Go To Cart</button>
          <button onClick={() => navigate("/products")}>Back</button>
        </div>
      </div>
    </div>
  );
}

function Cart() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  function removeItem(index) {
    const updatedCart = cartItems.filter((item, ind) => ind !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }

  function buyNow() {
    if (cartItems.length === 0) {
      alert("Cart Is Empty");
      return;
    }

    alert("Order Placed Successfully");
    localStorage.removeItem("cart");
    setCartItems([]);
  }

  return (
    <div className="cartPage">
      <h1>Cart Page</h1>

      <div className="cartContainer">
        {cartItems.length > 0 ? (
          cartItems.map((item, index) => (
            <div className="cartCard" key={index}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>

              <button className="removeBtn" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          ))
        ) : (
          <h2>No Products In Cart</h2>
        )}
      </div>

      {cartItems.length > 0 && (
        <button className="buyBtn" onClick={buyNow}>
          Buy Now
        </button>
      )}
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
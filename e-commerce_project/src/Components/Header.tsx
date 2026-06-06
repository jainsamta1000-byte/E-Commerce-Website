import "./Header.css";
import { NavLink } from "react-router-dom";
import logoWhite from "../assets/image/logo-white.png";
import mobileLogoWhite from "../assets/image/mobile-logo-white.png";
import searchIcon from "../assets/image/icons/search-icon.png";
import cartIcon from "../assets/image/icons/cart-icon.png";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
export function Header({ cart = [] }: { cart: { quantity: number }[] }) {
  const navigate = useNavigate();

  const [userParam] = useSearchParams();
  const search = userParam.get("search");
  useEffect(() => {
    const url = search ? `/api/products?search=${search}` : "/api/products";

    axios.get(url).then((res) => 
      console.log(res.data))
  }, [search]);
  const [inputText, setInputText] = useState("");
  let totalQuantity = 0;
  cart.forEach((item) => {
    totalQuantity += item.quantity || 0;
  });

  const handleSearch = () => {
    if (inputText.trim()) navigate(`/?search=${encodeURIComponent(inputText)}`);
  };
  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" alt="logo" src={logoWhite} />
          <img className="mobile-logo" alt="logo" src={mobileLogoWhite} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button  className="search-button" onClick={handleSearch}>
          <img alt="searchicon" className="search-icon" src={searchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img alt='cartIcon' className="cart-icon" src={cartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}

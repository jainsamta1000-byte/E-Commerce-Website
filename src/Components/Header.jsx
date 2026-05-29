import './Header.css';
import { NavLink } from 'react-router-dom';
import logoWhite from '../assets/image/logo-white.png';
import mobileLogoWhite from '../assets/image/mobile-logo-white.png';
import searchIcon from '../assets/image/icons/search-icon.png';
import cartIcon from '../assets/image/icons/cart-icon.png';

export function Header({ cart = [] }) {
  let totalQuantity = 0;
  cart.forEach(item => {
    totalQuantity += item.quantity;
  });
  return (
    <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo" src={logoWhite} />
            <img className="mobile-logo" src={mobileLogoWhite} />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" />

          <button className="search-button">
            <img className="search-icon" src={searchIcon} />
          </button>
        </div>

        <div className="right-section">
          <NavLink className="orders-link header-link" to="/orders">
            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink className="cart-link header-link" to="/checkout">
            <img className="cart-icon" src={cartIcon} />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>);
}
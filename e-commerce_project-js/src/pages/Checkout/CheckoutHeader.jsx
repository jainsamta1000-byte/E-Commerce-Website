import './CheckoutHeader.css'
import { Link } from 'react-router-dom';
import logo from '../../assets/image/logo.png';
import mobileLogo from '../../assets/image/mobile-logo.png';
import checkoutLockIcon from '../../assets/image/icons/checkout-lock-icon.png';

export function CheckoutHeader({ cart }) {

  return (
    <div className="checkout-header">
      <div className="header-content">
        <div className="checkout-header-left-section">
          <Link to="/">
            <img className="logo" src={logo} />
            <img className="mobile-logo" src={mobileLogo} />
          </Link>
        </div>

        <div className="checkout-header-middle-section">
          Checkout (
          <Link className="return-to-home-link" to="/">
            {cart.length} items
          </Link>
          )
        </div>

        <div className="checkout-header-right-section">
          <img src={checkoutLockIcon} />
        </div>
      </div>{" "}
    </div>
  );
}

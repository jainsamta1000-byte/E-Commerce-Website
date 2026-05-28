import { Link } from 'react-router-dom';
import './ErrorPage.css';
export function ErrorPage() {
    return (
        <div className="error-page">
            <h1>404</h1>
            <p>Oops! The page you're looking for doesn't exist.</p>
            <Link to="/">Return Home</Link>
        </div>
    );
}
    

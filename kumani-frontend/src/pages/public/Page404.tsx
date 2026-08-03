import { Link } from 'react-router-dom';
import Page404Styles from './Page404.css';

export default function Page404() {
  return (
    <div className="page404">
      <Page404Styles />
      <div className="container">
        <div className="error-content">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Sorry, the page you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="btn btn-primary btn-lg">Return Home</Link>
        </div>
      </div>
    </div>
  );
}
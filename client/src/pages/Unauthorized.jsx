import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="unauthorized-page">
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚫</div>
      <h1>Access Denied</h1>
      <p>
        You do not have the required permissions to view this page. 
        Please contact your administrator if you believe this is an error.
      </p>
      <Link to="/login" style={{ marginTop: '1.5rem' }}>
        <button className="btn btn-primary">Return to Login</button>
      </Link>
    </div>
  );
};

export default Unauthorized;

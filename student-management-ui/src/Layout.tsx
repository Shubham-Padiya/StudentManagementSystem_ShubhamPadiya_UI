import { Outlet, Link } from 'react-router-dom';
import { logout } from './auth';

export default function Layout() {
  return (
    <>
      <nav>
        <Link to="/students">Students</Link> |{' '}
        <Link to="/classes">Classes</Link> |{' '}
        <button onClick={logout}>Logout</button>
      </nav>
      <hr />
      <Outlet />
    </>
  );
}

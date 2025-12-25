import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './login';
import Layout from './Layout';
import Students from './Students';
import Classes from './Classes';
import { isLoggedIn } from './auth';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={isLoggedIn() ? <Layout /> : <Navigate to="/login" />}
        >
          <Route path="students" element={<Students />} />
          <Route path="classes" element={<Classes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

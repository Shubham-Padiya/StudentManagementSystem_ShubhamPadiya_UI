import api from './api';

export default function Login() {
  const login = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const username = (form.elements.namedItem('username') as HTMLInputElement)
      .value;
    const password = (form.elements.namedItem('password') as HTMLInputElement)
      .value;

    const res = await api.post('/auth/login', {
      username,
      password,
    });

    localStorage.setItem('token', res.data.data);
    window.location.href = '/students';
  };

  return (
    <form onSubmit={login}>
      <h2>Login</h2>
      <input name="username" placeholder="Username" />
      <input name="password" type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}

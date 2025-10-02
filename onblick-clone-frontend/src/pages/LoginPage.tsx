import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  const handleLogin = (token: string) => {
    localStorage.setItem("token", token);
    window.location.href = "/dashboard";
  };

  return <LoginForm onLogin={handleLogin} />;
}
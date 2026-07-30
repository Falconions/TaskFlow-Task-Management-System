import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { register as registerRequest } from "../../services/taskService";
import useAuth from "../../hooks/useAuth";
import { showError, showSuccess } from "../../components/UI/Toast";

export default function AuthForm({ register = false }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { register: field, handleSubmit, watch } = useForm();
  const submit = async (values) => {
    try {
      if (register) {
        await registerRequest(values);
        showSuccess("Account created. Please sign in.");
        navigate("/login");
      } else {
        await login({ username: values.username, password: values.password });
        navigate("/");
      }
    } catch (error) {
      showError(
        Object.values(
          error.response?.data || { error: "Something went wrong." },
        )
          .flat()
          .join(" "),
      );
    }
  };
  return (
    <main className="auth-page">
      <section className="auth-card glass">
        <div className="brand">
          <b>✓</b> TaskFlow
        </div>
        <p className="eyebrow">PERSONAL PRODUCTIVITY</p>
        <h1>{register ? "Create your space" : "Welcome back"}</h1>
        <p className="muted">
          {register
            ? "Start bringing calm to your daily work."
            : "Sign in with your username or email to continue."}
        </p>
        <form onSubmit={handleSubmit(submit)}>
          {register && (
            <>
              <label>
                Full name
                <input {...field("full_name", { required: true })} />
              </label>
              <label>
                Email
                <input type="email" {...field("email", { required: true })} />
              </label>
            </>
          )}
          <label>
            {register ? "Username" : "Username or email"}
            <input {...field("username", { required: true })} />
          </label>
          <label>
            Password
            <input
              type="password"
              {...field("password", { required: true, minLength: 8 })}
            />
          </label>
          {register && (
            <label>
              Confirm password
              <input
                type="password"
                {...field("confirm_password", {
                  required: true,
                  validate: (value) => value === watch("password"),
                })}
              />
            </label>
          )}
          <button className="gold wide">
            {register ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="switch">
          {register ? "Already have an account?" : "New to TaskFlow?"}{" "}
          <a onClick={() => navigate(register ? "/login" : "/register")}>
            {register ? "Sign in" : "Create an account"}
          </a>
        </p>
      </section>
    </main>
  );
}

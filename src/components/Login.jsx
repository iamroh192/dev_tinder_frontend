import { useForm } from "react-hook-form";
import AuthLogin from "../mutationHooks/useAuthenticateLogin";
import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const loginMutate = AuthLogin();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form data:", data);
    loginMutate.mutate(data);
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user) {
      navigate("/feed");
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-base-200 flex items-center justify-center">
      {/* Signup link at top right of page */}
      <div className="absolute top-4 right-6 text-sm">
        <span className="mr-1">New user?</span>
        <Link to="/signup" className="text-blue-600 hover:underline font-extrabold">
          Signup
        </Link>
      </div>

      {/* Login card */}
      <div className="card w-96 bg-base-100 shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <h2 className="text-3xl font-bold text-center">Login</h2>

            <div>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email</legend>
                <input
                  type="text"
                  className="input"
                  placeholder="Type here"
                  {...register("emailId", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email",
                    },
                  })}
                />
                {errors.emailId && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.emailId.message}
                  </p>
                )}
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  className="input"
                  placeholder="Type here"
                  {...register("password", {
                    required: "Password is required",
                  })}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </fieldset>
            </div>

            <div className="mt-6">
              <button type="submit" className="btn btn-primary btn-block">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

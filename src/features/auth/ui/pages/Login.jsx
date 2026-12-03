import React from "react";
import { Cloud, ArrowRightToLine } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
  let { register, handleSubmit, onLoginSubmit, errors, isSubmitting, navigate } = useAuth();

  return (
    <div className="min-h-screen bg-[#09070F] relative overflow-hidden flex items-center justify-center px-4">
      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-700/10 blur-3xl rounded-full" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-700/10 blur-3xl rounded-full" />

      {/* Small Decorative Card */}
      <div className="hidden lg:block absolute bottom-20 right-24 w-56 h-72 rounded-3xl overflow-hidden border border-white/10 bg-[#14111D]/60 backdrop-blur-xl">
        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
          alt="ai"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#15121D]/90 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Cloud size={30} className="text-white" />
          </div>

          <h1 className="text-white text-4xl font-bold mt-6">team-sync</h1>

          <p className="text-gray-400 mt-2 text-lg">
            Sign in to your workspace
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-6 mt-10">
          {/* Email */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label htmlFor="login-email" className="text-sm font-semibold tracking-wide text-gray-300 uppercase">
                Email Address
              </label>
            </div>

            <input
              id="login-email"
              type="email"
              autoComplete="username"
              placeholder="name@company.com"
              className="w-full h-14 rounded-xl bg-[#09070F] border border-white/10 px-5 text-white outline-none focus:border-purple-500 placeholder:text-gray-500"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label htmlFor="login-password" className="text-sm font-semibold tracking-wide text-gray-300 uppercase">
                Password
              </label>

            </div>

            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full h-14 rounded-xl bg-[#09070F] border border-white/10 px-5 text-white outline-none focus:border-purple-500 placeholder:text-gray-500"
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {errors.root && <p role="alert" className="text-red-400">{errors.root.message}</p>}

          {/* Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-14 rounded-xl bg-purple-600 hover:bg-purple-500 transition text-white font-semibold text-lg flex items-center justify-center gap-3 disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
            <ArrowRightToLine size={20} />
          </button>
        </form>

        {/* Footer */}
        <div className="mt-10 border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-purple-300 font-semibold cursor-pointer hover:text-purple-200"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>

    </div>
  );
};

export default Login;

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { loginEmployee } from "../state/auth/authAction";

export let useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();

  const onRegisterSubmit = () => {
    setError("root", { message: "Self-registration is not available. Please contact your administrator for an account." });
  };

  const onLoginSubmit = async ({ email, password }) => {
    try {
      await dispatch(loginEmployee({ email, password })).unwrap();
    } catch (error) {
      setError("root", { message: typeof error === "string" ? error : "Unable to sign in. Please try again." });
    }
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    onRegisterSubmit,
    onLoginSubmit,
    navigate,
  };
};

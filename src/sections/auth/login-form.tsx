import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
// icons
import { Eye, EyeOff } from "lucide-react";
// components
import FormProvider, { RHFTextField } from "../../components/hook-form";
import { Button } from "../../components/button";
import { IconButton } from "../../components/icon-button";
import { LoadingScreen } from "../../components/loading-screen";
// auth
import { AuthContext } from "../../auth/jwt/auth-context";

type FormValuesProps = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const { login } = useContext(AuthContext);

  const LoginSchema = yup.object().shape({
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  const defaultValues = {
    email: "ulbert.vo@gmail.com",
    password: "NhiVo1203@@",
  };

  const methods = useForm({
    resolver: yupResolver(LoginSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    setError,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = async (data: FormValuesProps) => {
    try {
      await login(data.email, data.password);

      navigate("/");
    } catch (error: unknown) {
      console.error("Login error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Login failed. Please try again.";
      setError("root", {
        type: "manual",
        message: errorMessage,
      });
    }
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  if (isSubmitting) {
    return (
      <div className="flex justify-center py-8">
        <LoadingScreen variant="spinner" text="Logging in..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-4">
          <RHFTextField
            name="email"
            label="Email"
            placeholder="Enter your email"
          />

          <div className="relative">
            <RHFTextField
              name="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />
            <div className="absolute right-3 top-8">
              <IconButton
                variant="ghost"
                size="sm"
                onClick={handleShowPassword}
                tooltip={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </IconButton>
            </div>
          </div>

          {methods.formState.errors.root && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
              {methods.formState.errors.root.message}
            </div>
          )}

          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isSubmitting}
            className="mt-6"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </div>
      </FormProvider>

      <div className="text-center">
        <p className="text-sm text-gray-600">
          Demo account: <strong>ulbert.vo@gmail.com</strong> /{" "}
          <strong>NhiVo1203@@</strong>
        </p>
      </div>
    </div>
  );
}

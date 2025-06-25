import { lazy } from "react";
import { useRoutes } from "react-router-dom";

import { AuthLayout } from "../layouts/auth";
import { MainLayout } from "../layouts/main";

const LoginPage = lazy(() => import("../pages/auth/login"));
const HomePage = lazy(() => import("../pages/home"));
const CartPage = lazy(() => import("../pages/cart"));

const authRoutes = {
  path: "/auth",
  children: [
    {
      path: "login",
      element: (
        <AuthLayout>
          <LoginPage />
        </AuthLayout>
      ),
    },
  ],
};

const mainRoutes = {
  path: "/",
  children: [
    {
      path: "",
      element: (
        <MainLayout>
          <HomePage />
        </MainLayout>
      ),
    },
    {
      path: "cart",
      element: (
        <MainLayout>
          <CartPage />
        </MainLayout>
      ),
    },
  ],
};

export default function Routes() {
  return useRoutes([authRoutes, mainRoutes]);
}

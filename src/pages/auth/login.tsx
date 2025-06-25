import { Helmet } from "react-helmet-async";
// sections
import LoginView from "../../sections/auth/login-view";

export default function LoginPage() {
  return (
    <>
      <Helmet>
        <title>Đăng nhập</title>
      </Helmet>

      <LoginView />
    </>
  );
}

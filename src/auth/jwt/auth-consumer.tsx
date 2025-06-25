// components
import { LoadingScreen } from "../../components/loading-screen";
//
import { AuthContext } from "./auth-context";

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function AuthConsumer({ children }: Props) {
  return (
    <AuthContext.Consumer>
      {(auth) =>
        auth.loading ? (
          <LoadingScreen overlay variant="spinner" text="Loading..." />
        ) : (
          children
        )
      }
    </AuthContext.Consumer>
  );
}

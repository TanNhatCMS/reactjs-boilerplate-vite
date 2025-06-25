import { HelmetProvider } from "react-helmet-async";
import { Suspense, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./auth/jwt/auth-provider";
import { AuthConsumer } from "./auth/jwt/auth-consumer";
import { ThemeProvider, useTheme } from "./theme";
import { SettingsProvider, SettingsDrawer } from "./components/settings";
import { SnackbarProvider } from "./components/snackbar";
import ReduxProvider from "./redux/redux-provider";
import Routes from "./routes/routes";

// App content with theme integration
function AppContent() {
  const { isDark } = useTheme();

  // Apply dark class to document root
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className={isDark ? "dark" : ""}>
      <SnackbarProvider>
        <SettingsDrawer />
        <Routes />
      </SnackbarProvider>
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense>
          <AuthProvider>
            <ReduxProvider>
              <AuthConsumer>
                <SettingsProvider>
                  <ThemeProvider>
                    <AppContent />
                  </ThemeProvider>
                </SettingsProvider>
              </AuthConsumer>
            </ReduxProvider>
          </AuthProvider>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

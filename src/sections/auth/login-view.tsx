import LoginForm from "./login-form";
import { Button } from "../../components/button";

export default function LoginView() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">
            <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
              <span className="text-2xl">🔐</span>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Welcome Back!
            </h1>
            <p className="text-blue-100">Login to continue to the system</p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <LoginForm />
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-100">
            <div className="text-center space-y-4">
              <p className="text-sm text-gray-600">Don't have an account?</p>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() =>
                  alert("Registration feature will be updated soon!")
                }
              >
                Create New Account
              </Button>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-center space-x-4 text-xs text-gray-500">
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Terms of Service
                </a>
                <span>•</span>
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </a>
                <span>•</span>
                <a href="#" className="hover:text-blue-600 transition-colors">
                  Support
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Demo Account</h3>
            <div className="text-sm space-y-1">
              <p className="text-gray-600">
                <span className="font-medium">Email:</span> ulbert.vo@gmail.com
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Password:</span> NhiVo1203@@
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            © 2024 Eyepax. All rights reserved.
          </p>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full opacity-10 blur-3xl"></div>
      </div>
    </div>
  );
}

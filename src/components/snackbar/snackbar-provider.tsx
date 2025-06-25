import React, { createContext, useContext, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "../../utils/cn";

export type SnackbarType = "success" | "error" | "warning" | "info";

export interface SnackbarConfig {
  id: string;
  message: string;
  type: SnackbarType;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface SnackbarContextType {
  showSnackbar: (config: Omit<SnackbarConfig, "id">) => void;
  hideSnackbar: (id: string) => void;
  hideAllSnackbars: () => void;
}

const SnackbarContext = createContext<SnackbarContextType | null>(null);

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within SnackbarProvider");
  }
  return context;
};

interface SnackbarItemProps {
  config: SnackbarConfig;
  onClose: (id: string) => void;
}

function SnackbarItem({ config, onClose }: SnackbarItemProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => onClose(config.id), 300);
  }, [config.id, onClose]);

  React.useEffect(() => {
    if (config.duration) {
      const timer = setTimeout(handleClose, config.duration);
      return () => clearTimeout(timer);
    }
  }, [config.duration, handleClose]);

  const getIcon = () => {
    switch (config.type) {
      case "success":
        return <CheckCircle className="h-5 w-5" />;
      case "error":
        return <AlertCircle className="h-5 w-5" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5" />;
      case "info":
        return <Info className="h-5 w-5" />;
    }
  };

  const getColors = () => {
    switch (config.type) {
      case "success":
        return "bg-success-50 border-success-500 text-success-600 dark:bg-success-600/10 dark:border-success-500 dark:text-success-50";
      case "error":
        return "bg-error-50 border-error-500 text-error-600 dark:bg-error-600/10 dark:border-error-500 dark:text-error-50";
      case "warning":
        return "bg-warning-50 border-warning-500 text-warning-600 dark:bg-warning-600/10 dark:border-warning-500 dark:text-warning-50";
      case "info":
        return "bg-info-50 border-info-500 text-info-600 dark:bg-info-600/10 dark:border-info-500 dark:text-info-50";
    }
  };

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border card-shadow max-w-sm w-full transition-all duration-300",
        getColors(),
        isVisible
          ? "opacity-100 transform translate-x-0"
          : "opacity-0 transform translate-x-full"
      )}
    >
      <div className="flex-shrink-0">{getIcon()}</div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{config.message}</p>
        {config.action && (
          <button
            onClick={config.action.onClick}
            className="mt-2 text-sm font-medium underline hover:no-underline text-primary-600"
          >
            {config.action.label}
          </button>
        )}
      </div>

      <button
        onClick={handleClose}
        className="flex-shrink-0 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

interface SnackbarProviderProps {
  children: React.ReactNode;
  maxSnackbars?: number;
}

export function SnackbarProvider({
  children,
  maxSnackbars = 3,
}: SnackbarProviderProps) {
  const [snackbars, setSnackbars] = useState<SnackbarConfig[]>([]);

  const showSnackbar = useCallback(
    (config: Omit<SnackbarConfig, "id">) => {
      const id =
        Date.now().toString() + Math.random().toString(36).substr(2, 9);
      const newSnackbar: SnackbarConfig = {
        ...config,
        id,
        duration: config.duration ?? 5000,
      };

      setSnackbars((prev) => {
        const updated = [newSnackbar, ...prev];
        return updated.slice(0, maxSnackbars);
      });
    },
    [maxSnackbars]
  );

  const hideSnackbar = useCallback((id: string) => {
    setSnackbars((prev) => prev.filter((snackbar) => snackbar.id !== id));
  }, []);

  const hideAllSnackbars = useCallback(() => {
    setSnackbars([]);
  }, []);

  const contextValue: SnackbarContextType = {
    showSnackbar,
    hideSnackbar,
    hideAllSnackbars,
  };

  return (
    <SnackbarContext.Provider value={contextValue}>
      {children}
      {createPortal(
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
          {snackbars.map((snackbar) => (
            <SnackbarItem
              key={snackbar.id}
              config={snackbar}
              onClose={hideSnackbar}
            />
          ))}
        </div>,
        document.body
      )}
    </SnackbarContext.Provider>
  );
}

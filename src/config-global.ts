// API
// ----------------------------------------------------------------------

export const HOST_API =
  import.meta.env.VITE_HOST_API || "http://localhost:4000";

export const PATH_AFTER_LOGIN = "/dashboard";

// LAYOUT
// ----------------------------------------------------------------------

export const HEADER = {
  H_MOBILE: 64,
  H_DESKTOP: 80,
  H_DESKTOP_OFFSET: 80 - 16,
};

export const NAV = {
  W_BASE: 260,
  W_DASHBOARD: 280,
  W_DASHBOARD_MINI: 88,
  //
  H_DASHBOARD_ITEM: 48,
  H_DASHBOARD_ITEM_SUB: 36,
  //
  H_DASHBOARD_ITEM_HORIZONTAL: 32,
};

export const AUTH_API = {
  domain: import.meta.env.VITE_AUTH_DOMAIN,
  clientId: import.meta.env.VITE_AUTH_CLIENT_ID,
  callbackUrl: import.meta.env.VITE_AUTH_CALLBACK_URL,
};

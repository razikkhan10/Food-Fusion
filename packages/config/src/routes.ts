/** routes.ts - route constants so links are not hard-coded strings all over the apps. */
export const ROUTES = {
  login: "/login",
  forbidden: "/forbidden",
  suspended: "/suspended",
  cashier: { pos: "/pos", tables: "/tables", orders: "/orders", billing: (id: string) => `/billing/${id}` },
  customer: { entry: (token: string) => `/t/${token}`, cart: "/cart", track: (id: string) => `/track/${id}` },
} as const;

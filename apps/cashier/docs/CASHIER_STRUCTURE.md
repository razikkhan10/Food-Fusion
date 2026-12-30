# Food Fusion Cashier

This app runs on port 3004 in the razikkhan10/Food-Fusion monorepo. It reuses the existing workspace packages.

## Folder map

| Path under apps/cashier | Responsibility                                                                                              |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| src/app                 | Next.js routes, root layout and globals.css. The (home) group shares a layout without adding a URL segment. |
| src/components/ui       | Controls.tsx exports Button, Input, Select and CalendarField. Surfaces.tsx exports Card, Dialog and Art.    |
| src/components/layout   | AppProviders.tsx and Navigation.tsx, which holds the sidebar, header and tabs.                              |
| src/components/features | Screens and related parts. Tables.tsx shares table cards and OrderCards.tsx shares order views.             |
| src/hooks               | useHome.ts handles the draft, register, table selection, bookings and browser session storage.              |
| src/services            | Existing cashier authentication and OTP API contracts.                                                      |
| src/modules             | Catalog, pricing, table definitions and order-mode rules.                                                   |
| src/utils               | Generic formatting helpers, such as Indian currency formatting.                                             |
| src/types               | Shared order, booking and register types.                                                                   |
| src/assets/images       | Existing home, menu and login artwork.                                                                      |
| src/assets/icons        | Cashier SVG icons and custom icon components.                                                               |
| src/assets/fonts        | Local font files and their licenses.                                                                        |
| public                  | Manifest and install icons with stable public URLs.                                                         |

Lucide icons are imported from the installed library. App-install icons are served from `public/icons` at the URLs declared in the web manifest.

## Routes and flows

| URL                                | Main implementation                                                                                                              |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| /                                  | Cashier login entry.                                                                                                             |
| /login                             | Role picker and LoginForm. A generated code is available in local frontend mode.                                                 |
| /login/home-preview                | Legacy bookmark that redirects to /home in development and returns 404 in production.                                            |
| /home                              | Home uses the sidebar, header, content, order panel, dialogs and AI helper. An order query parameter reopens a saved demo order. |
| /menu                              | Home opens DineInMenu with the catalog, filters and OrderCart.                                                                   |
| /tables                            | Home renders TablesBoard with table statuses, search and table actions.                                                          |
| /schedule                          | Home opens ScheduleScreen for Dine In, Delivery and Pick up. OrderEntry and the existing menu handle cart review.                |
| /pos                               | Legacy POS URL redirects to /home.                                                                                               |
| /orders, /reservations, /qr-alerts | Placeholder routes share one header component. The Home panel and dialogs still handle local demo orders and reservations.       |
| /billing/[orderId]                 | Billing placeholder. Download demo invoices from order confirmation or saved order details.                                      |
| /forbidden, /suspended             | Existing role and subscription destinations.                                                                                     |

### Generate Order

1. From Home, select **Delivery**, then **Create New Order**. From the Tables order panel, choose **Create New Order** and then **Delivery** from **Order Type**.
2. Enter customer name, contact number and delivery address. Email is optional. Select **Save** to confirm the details.
3. Use **Search for items** or **Add Item** to open the menu. Adjust quantities and save notes or add-ons. Use **Review Cart** to return to the form.
4. Select **Send To Kitchen** to save the local demo order and assign its number. Download the invoice from confirmation or saved order details. **Go To Orders** opens the saved order in the Home order panel.

`OrderEntry.tsx` keeps the draft when switching between the form and menu. Dine In requires a table, Take Away requires customer and contact details, and Delivery also requires an address. The menu cart and saved order details show the delivery address. `OrderCards.tsx` provides the cart and invoice action for all three order types. Kitchen dispatch and payments remain demo actions.

### Scheduled orders

The Schedule screen collects a future date and time. Dine In requires a table with enough seats and allows booking with or without items. Delivery requires an address, while Delivery and Pick up both record a payment preference. A two-hour seating window prevents overlapping table reservations. OrderEntry keeps the draft through menu browsing and cart review. The **Schedule Order** action assigns the number and stores the order in the current tab. **Ongoing** orders move to **Completed** when marked complete.

### Reserve a table

Open the right panel on Tables and select **Reserve a Table**. Enter a future date and time, choose a table in **Assigned table**, and save. A table shows **Reserved** for an upcoming reservation or scheduled Dine In order when there is no open walk-in order for that table. The panel marks old entries as **Past booking** so they can still be edited or removed.

## Shared components

The top-level Cashier stylesheet hides scrollbar tracks while keeping scrolling available. CalendarField opens a reusable calendar with month navigation and future-date selection. The Schedule form and menu cart use the same controls as the existing screens.

- Button accepts variant, size, icon, iconPosition, fullWidth, native button props and className. Shared colors and base dimensions are defined in globals.css.
- Input accepts label, error, variant, controlSize and native input props. Booking and order forms pass their own labels and validation.
- TableCard accepts table number, status, guest and a click handler. The Tables board, Home booking view and quick picker render it. TableSection groups the cards by capacity.
- Card accepts section or article semantics and normal HTML props.
- Dialog shares focus and Escape behavior. Modal adds a standard title bar and close button.
- Select renders Order Type, Floor, Table No, booking assignment and Theme with the same arrow, typography and tokens. Browsers with custom select support also use the themed option list.
- The sidebar and order panel use global type scales that stay stable when panels are toggled.

## Authentication

Local frontend work in Git Bash:

    NEXT_PUBLIC_CASHIER_FRONTEND_ONLY=true npm run dev -w @ff/cashier -- --hostname 127.0.0.1

Open http://127.0.0.1:3004/home directly or use the demo code on /login. This mode is limited to existing Cashier UI pages on a loopback address in development. It creates no session cookie and grants no backend authorization.

With this flag off or in production, proxy.ts validates the backend-issued ff_session cookie, cashier role and subscription status. A supplied cookie goes through the same checks even in local frontend mode. Tenant branding uses the existing API client for authenticated requests. Live staff sign-in and OTP still require the backend. The existing Logout dialog ends the local demo without signing out the server session.

## Theme and font settings

Select Light, Dark or Sage in the Cashier Settings dialog. next-themes remembers the browser preference. CASHIER_THEME controls the default for a browser with no saved preference.

Set CASHIER_FONT to poppins, montserrat or system. Font declarations and design tokens are in src/app/globals.css. No component imports font configuration.

## Verification commands

    npm run lint -w @ff/cashier
    npm run type-check -w @ff/cashier
    npm run test -w @ff/cashier
    npm run build:cashier

Run the app or build once before a cold type check so Next.js generates its type declarations. Use the existing monorepo and keep your .env.local outside version control.

## Installing this update

Extract the release ZIP from the Food-Fusion repository root. It contains
`apps/cashier` and uses the existing monorepo workspace packages. Back up the old Cashier directory outside `apps/` before extracting so moved files are replaced cleanly. Restore your local environment file from the backup and keep it outside version control.

# Food Fusion Cashier

Cashier is the restaurant counter app in the Food Fusion monorepo. Staff use it to take orders, reserve tables, and download invoice PDFs. It runs on **port 3004** and is designed for desktop and tablet screens.

## 1. Run the app

You need the **full Food Fusion repository**, Node.js 22 (the version in the root `.nvmrc`), and npm. Run commands from the **repository root**, where the main `package.json` is located.

1. On a fresh checkout, install the workspace dependencies:

   ```bash
   npm ci
   ```

2. Start the local demo in **Git Bash** or Bash:

   ```bash
   NEXT_PUBLIC_CASHIER_FRONTEND_ONLY=true npm run dev -w @ff/cashier -- --hostname 127.0.0.1
   ```

3. Open [http://127.0.0.1:3004/login](http://127.0.0.1:3004/login), click **Cashier**, and submit the code already filled in for you.

The demo runs without a backend. Saved demo orders and bookings stay in the current tab through a refresh. Use the same tab and keep the same address during a test. `localhost` and `127.0.0.1` have separate browser storage.

## 2. Take an order

1. Open **Home**, choose an order type, and click **Create New Order**:

   | Order type    | Details to enter                                                              |
   | ------------- | ----------------------------------------------------------------------------- |
   | **Dine In**   | Choose an available table, then enter the customer's name and contact number. |
   | **Take Away** | Enter the customer's name and contact number.                                 |
   | **Delivery**  | Enter the customer's name, contact number, and delivery address.              |

2. Click **Save** to confirm the customer details. Email is optional.
3. Use **Add Item** to browse the menu or **Search for items** to find a dish. Use **+ / −** to change quantity. Use the item notes action to add instructions or extras.
4. Click **Review Cart** if you are in the menu. Once customer details are saved and the cart has items, choose **Generate Invoice** to download the PDF or **Send To Kitchen** to save the demo order.
5. On the confirmation screen, **Go To Orders** opens the saved order in the right panel.

## 3. Reserve a table

1. Open **Tables**, expand the right panel, and click **Schedule New Order**.
2. Enter the guest name, number of guests, and a **future date and time**.
3. Choose a table in **Assigned table** and click **Save booking**.
4. The table shows **Reserved**. Click the card or use the pencil beside the booking in **Scheduled Orders** to edit it.

A booking with **No table assigned** still appears in the scheduled list. The table keeps its existing status. Past bookings are marked **Past booking**. A table with an open order displays **Active** until the order is closed.

## 4. Find any card on screen

All paths in this section are relative to `apps/cashier/`.

| Card or panel                  | Where it appears                                                                      | What it shows and what you can do                                                                                                                                     | Code                                                                                                                    |
| ------------------------------ | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **Available table**            | Tables, Home → **Book Table**, quick table picker                                     | Shows the table number. Click to start a Dine In order with that table selected.                                                                                      | [Tables.tsx](src/components/features/Tables.tsx)                                                                        |
| **Active table**               | Tables and Home → **Dine In**                                                         | Shows the table and guest. Click to view the current order in the right panel.                                                                                        | [Tables.tsx](src/components/features/Tables.tsx)                                                                        |
| **Reserved table**             | Tables and the matching floor in **Book Table**                                       | Shows a calendar icon and **Reserved**. Click to open the booking form.                                                                                               | [Tables.tsx](src/components/features/Tables.tsx)                                                                        |
| **Take Away / Delivery order** | Home → **Take Away** or **Delivery**, after an order is saved                         | Shows order details, items, and the address for Delivery. Click the order label to open it in the right panel.                                                        | [HomeContent.tsx](src/components/features/HomeContent.tsx) and [OrderCards.tsx](src/components/features/OrderCards.tsx) |
| **Selected order**             | Right panel after selecting an active table, an order card, or an order search result | Shows the saved order and PDF action. **Manage order** opens actions to edit or close it.                                                                             | [OrderPanel.tsx](src/components/features/OrderPanel.tsx) and [HomeDialogs.tsx](src/components/features/HomeDialogs.tsx) |
| **Scheduled booking**          | Right panel → **Scheduled Orders**                                                    | Shows the guest, booking ID, date, guest count, and assigned table. Use the pencil to edit or the bin to cancel. The phone action appears when a number is available. | [OrderPanel.tsx](src/components/features/OrderPanel.tsx)                                                                |
| **Menu category and dish**     | Menu or **Add Item**                                                                  | Category tiles filter dishes. Each dish card shows its photo, price, and availability. Click **Add** or adjust its quantity.                                          | [DineInMenu.tsx](src/components/features/DineInMenu.tsx)                                                                |
| **Cart and order review**      | Right side of **Add Item**, and below item search in **Generate Order**               | See items, quantities, notes, and prices. **Review Cart** takes you back to the order form.                                                                           | [OrderCards.tsx](src/components/features/OrderCards.tsx)                                                                |
| **Empty order view**           | Home when the selected order type has no orders                                       | Shows an illustration and a shortcut to start an order or choose a table.                                                                                             | [HomeContent.tsx](src/components/features/HomeContent.tsx)                                                              |

The right panel also shows **Active Tables**, **Available Tables**, and **Reservations**. The reservations count includes upcoming bookings that have no assigned table.

## 5. Find the code to change

| I want to change…                                                        | Open…                                                                                                                                                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A button, input, or dropdown used across screens                         | [Controls.tsx](src/components/ui/Controls.tsx). Exports `Button`, `Input`, and `Select`. Screens pass labels, variants, values, and actions through props.                                                   |
| The shared card shell or modal behavior                                  | [Surfaces.tsx](src/components/ui/Surfaces.tsx). Exports `Card`, `Dialog`, `Modal`, and `Art`. The screen passes card content as children.                                                                    |
| The design of all table cards                                            | [Tables.tsx](src/components/features/Tables.tsx). One `TableCard` takes `status`, `id`, `guest`, `selected`, and `onClick`. The status changes the badge and label. `TableSection` groups cards by capacity. |
| What happens when a table is clicked or an order is saved                | [useHome.ts](src/hooks/useHome.ts). [orderModel.ts](src/modules/orderModel.ts) defines the table states and order rules.                                                                                     |
| The booking form, past-date validation, or order management dialog       | [HomeDialogs.tsx](src/components/features/HomeDialogs.tsx). New and existing bookings use the same form.                                                                                                     |
| Customer fields, add-ons, or order confirmation                          | [OrderEntry.tsx](src/components/features/OrderEntry.tsx).                                                                                                                                                    |
| Dish names, categories, food photos, or prices                           | [catalog.ts](src/modules/catalog.ts) and [orderModel.ts](src/modules/orderModel.ts).                                                                                                                         |
| Shared quantity buttons, saved order details, or the PDF download action | [OrderCards.tsx](src/components/features/OrderCards.tsx). Menu and order review use the same cart controls.                                                                                                  |
| The sidebar, top bar, or order-type tabs                                 | [Navigation.tsx](src/components/layout/Navigation.tsx).                                                                                                                                                      |
| Images, icons, fonts, or theme colors                                    | `src/assets/images/`, `src/assets/icons/`, `src/assets/fonts/`, and [globals.css](src/app/globals.css).                                                                                                      |

## 6. Demo and integration status

| Area                                            | Current behavior                                                                                                                                              |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Order entry, table reservations, invoices       | Work in the local demo. Start from `/home`, `/menu`, or `/tables`.                                                                                            |
| Kitchen                                         | **Send To Kitchen** saves a local demo order. Live kitchen dispatch still needs integration.                                                                  |
| Billing, Orders, Reservations, QR Alerts routes | `/billing/[orderId]`, `/orders`, `/reservations`, and `/qr-alerts` are placeholder pages. Use Home and Tables for demo orders, bookings, and invoice PDFs.    |
| Login and permissions                           | The role picker supports demo sign-in. Regular protected routes expect a Cashier session from the backend. Live staff sign-in and OTP still need integration. |
| Payments and offline mode                       | Split payments and offline operation still need implementation. The browser manifest and install icons are present.                                           |

For backend integration, use [`.env.example`](.env.example) as the template for `apps/cashier/.env.local`. Set the API URL and server-side session secret for your environment, then run `npm run dev:cashier` from the repo root. Keep `.env.local` out of Git.

## 7. Check your changes

From the repository root:

```bash
npm run lint -w @ff/cashier
npm run build:cashier
npm run type-check -w @ff/cashier
npm run test -w @ff/cashier
```

Run the build before type-checking on a fresh checkout so Next.js generates its route types. For a UI smoke test, sign in, reserve an available table, create an order, and download its PDF.

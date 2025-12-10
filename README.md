# Lumina - Modern E-Commerce Demo

## Technical Description

This project is a high-fidelity frontend demonstration of a modern e-commerce application.

### Tech Stack
*   **Core:** React 18 with TypeScript for type-safe component logic.
*   **Styling:** Tailwind CSS for rapid, utility-first styling, ensuring a fully responsive and custom visual identity without writing custom CSS files.
*   **Routing:** `react-router-dom` (HashRouter) for client-side navigation.
*   **Icons:** `lucide-react` for consistent, clean vector icons.
*   **Build/Env:** Standard ESM module structure.

### Project Structure
*   `context/CartContext.tsx`: Uses the React Context API to manage global cart state (add/remove items, calculate totals). This avoids prop-drilling.
*   `components/`: Contains reusable UI elements.
    *   `Layout.tsx`: Handles the sticky header and consistent footer.
    *   `CartDrawer.tsx`: A modern slide-over panel for the cart, utilizing a portal-like overlay strategy.
*   `pages/`: Route-specific logic.
    *   `Catalog.tsx`: Implements client-side filtering and searching logic.
*   `constants.ts`: Serves as the mock database for products.

### Future Expansion Suggestions
To convert this demo into a real production store:
1.  **Backend:** Implement Node.js/Express or Next.js API routes to serve products from a database (PostgreSQL or MongoDB) instead of `constants.ts`.
2.  **CMS:** Integrate a Headless CMS (like Sanity or Contentful) to allow non-technical users to update product details and blog content.
3.  **Authentication:** Add Auth0, Clerk, or Firebase Auth for user accounts, order history, and saved addresses.
4.  **Payments:** Replace the demo checkout with Stripe Elements or PayPal integration. Server-side validation of cart totals is crucial here.
5.  **State Management:** For a larger app, migrate from Context API to Redux Toolkit or Zustand for better performance optimization.

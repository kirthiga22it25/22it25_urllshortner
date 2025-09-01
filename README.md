

# System Design Document

**Project:** React URL Shortener Web Application

---

## 1. **Introduction**

The goal of this system is to provide a URL Shortening application with mandatory logging middleware, unique short link generation, redirection, and validity management. The solution emphasizes scalability, modularity, and maintainability.

---

## 2. **Key Design Decisions**

* **Frontend Framework:** React (chosen for modular components, fast development with Vite, and scalability).
* **Middleware:** Custom logging middleware implemented as a separate file to ensure clean code separation and meet evaluation constraints.
* **Client-Side Routing:** React Router is used to manage navigation between the URL creation page, analytics page, and redirection handler.
* **State Management:** React `useState` and `useEffect` hooks are used for lightweight state handling. For larger scale, Redux or Context API can be introduced.
* **Code Organization:**

  * `src/middleware/` → Logging middleware.
  * `src/components/` → UI components.
  * `src/pages/` → Pages like Home, Analytics, Redirect.
  * `src/utils/` → Helper functions like ID/shortcode generator.

---

## 3. **Data Modeling**

Since persistence is not required for this evaluation, we use **in-memory data structures** within the React state:

### Entities

* **URLMapping**

  ```js
  {
    id: string,               // Unique identifier
    longUrl: string,          // Original URL
    shortCode: string,        // Unique shortcode (custom or generated)
    createdAt: Date,          // Creation timestamp
    expiry: Date,             // Expiry time (default 30 min if not provided)
    clicks: number            // Count of redirection clicks
  }
  ```

---

## 4. **Technology Selection & Justification**

* **React (Vite):** Fast setup, efficient HMR (Hot Module Replacement), modern build system compared to CRA.
* **JavaScript (ES6+):** Core logic written in plain JS for flexibility.
* **React Router:** Client-side routing for seamless navigation and redirection handling.
* **Custom Logging Middleware:** Enforces structured logging (instead of `console.log`) to monitor API usage and user interactions.
* **UUID / Nanoid:** For generating unique shortcodes if none is provided.

---

## 5. **Scalability & Maintainability**

* **Scalability:**

  * URL mappings are currently in-memory. In production, this would shift to a database (e.g., Redis for quick lookups or MongoDB for flexible schema).
  * Middleware logging could be extended to push logs to external systems (e.g., ELK stack, Datadog).
* **Maintainability:**

  * Code modularized by features.
  * Middleware is independent and reusable.
  * Easy to add new features (analytics dashboard, authentication, persistence layer).

---

## 6. **Assumptions**

* All APIs are pre-authorized (no login/registration needed).
* Data persistence is not required (valid only during app session).
* Expiry is handled by checking current time against `expiry` field during redirection.
* Shortcodes must be alphanumeric and reasonably short.


Do you want me to also **make this as a nicely formatted PDF (with headings & tables)** so you can directly upload it?

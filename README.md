# ProductVault — Product Manager App

A single-page application built with React for managing a product inventory.

---

## Tech Stack

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| Framework        | React 18                       |
| State Management | React Context API + useReducer |
| HTTP Client      | Axios                          |
| Mock API         | json-server                    |
| Testing          | Jest + React Testing Library   |
| Styling          | Vanilla CSS                    |

---

## Project Structure

```
product-manager/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ProductCard.js    # single product card with inline edit and delete
│   │   └── ProductForm.js    # add new product form with validation
│   ├── context/
│   │   └── ProductContext.js # global state, actions, and API calls
│   ├── services/
│   │   └── productService.js # axios API calls (GET, POST, PUT, DELETE)
│   ├── tests/
│   │   └── App.integration.test.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── db.json                   # json-server mock database
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- npm v9+

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/product-manager.git
cd product-manager
npm install
```

### Running the App

You need two terminals running at the same time.

**Terminal 1 — start the mock API:**

```bash
npm run api
# json-server runs at http://localhost:3001
```

**Terminal 2 — start the React app:**

```bash
npm start
# App runs at http://localhost:3000
```

### Running Tests

```bash
npm test
```

---

## Features

- View all products fetched from the API on load
- Add a new product with form validation
- Edit a product inline directly on the card
- Delete a product with a confirmation prompt
- Toast notifications for every action
- Loading, error, and empty states handled
- Fully responsive — mobile, tablet, and desktop

---

## API Endpoints (json-server)

| Method | Endpoint        | Description          |
| ------ | --------------- | -------------------- |
| GET    | `/products`     | Fetch all products   |
| POST   | `/products`     | Create a new product |
| PUT    | `/products/:id` | Update a product     |
| DELETE | `/products/:id` | Delete a product     |

---

## Design Decisions

- **Context + useReducer** over Redux — the app state is a single list, Redux would be overkill here
- **Axios** over fetch — cleaner error handling and easier to configure a base URL
- **Inline editing** — editing happens directly on the card instead of a separate modal, keeping the UI simple
- **Service layer** — all API calls are isolated in `productService.js` so components never talk to the API directly

---

## Known Limitations

- No pagination — all products load at once
- No search or filter functionality
- json-server data resets if `db.json` is manually edited
- No authentication

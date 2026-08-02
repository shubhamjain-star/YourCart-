# YourCart

**YourCart** is a modern and responsive e-commerce web application built with **React.js**, **Vite**, **Tailwind CSS**, and **Redux Toolkit**. It provides users with a smooth shopping experience with product browsing, category-based filtering, search, cart management, wishlist functionality, and light/dark theme support.

## Live Demo

 **Live Demo:** *Coming Soon*

## Features

* Browse a wide range of products
* Search products by name
* Browse products by categories
* Add and remove products from cart
* Increase or decrease product quantities
* Add and remove products from wishlist
* Light and dark theme support
* Fully responsive design
* Fast and optimized frontend using Vite
* shimmer loading effects for better user experience
* Product details page
* Dynamic product data using REST API
* Client-side routing with React Router

## Tech Stack

### Frontend

* **React.js** – Component-based UI development
* **Vite** – Fast development and build tooling
* **Tailwind CSS** – Responsive and modern styling
* **Redux Toolkit** – Global state management
* **React Router** – Client-side navigation
* **Font Awesome** – Icons

### API

* **DummyJSON API** – Product and category data

### Development Tools

* **Git & GitHub** – Version control and project management
* **VS Code** – Development environment
* **ESLint** – Code quality and consistency

## Project Structure

```text
yourcart/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── cart/
│   │   ├── common/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── product/
│   │   └── ...
│   │
│   ├── data/
│   │
│   ├── pages/
│   │
│   ├── redux/
│   │   ├── cartSlice.js
│   │   ├── wishlistSlice.js
│   │   ├── themeSlice.js
│   │   └── store.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

Follow the steps below to run YourCart locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/yourcart.git
```

### 2. Navigate to the project

```bash
cd yourcart
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command           | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Starts the development server |
| `npm run build`   | Creates a production build    |
| `npm run preview` | Previews the production build |
| `npm run lint`    | Runs ESLint                   |

## Application Flow

```text
User
  │
  ▼
Home Page
  │
  ├── Browse Products
  │       │
  │       ├── Search
  │       ├── Categories
  │       └── Product Details
  │
  ├── Wishlist
  │
  ├── Cart
  │       │
  │       ├── Update Quantity
  │       ├── Remove Items
  │       └── View Total
  │
  └── Theme Toggle
          │
          ├── Light Mode
          └── Dark Mode
```

## UI & UX

YourCart focuses on providing a clean and intuitive shopping experience.

### Highlights

* Responsive layout for different screen sizes
* Consistent design system
* Dark and light themes
* Product loading shimmer effects
* Interactive hover states
* Clear navigation
* Reusable React components
* Mobile-friendly interface

## API Integration

YourCart uses the **DummyJSON API** to retrieve product information dynamically.

The application uses API endpoints for:

* Fetching products
* Fetching individual product details
* Searching products
* Fetching product categories
* Filtering products by category

This allows the application to simulate a real-world e-commerce product catalog without maintaining a separate product database.

## State Management

**Redux Toolkit** is used to manage application-wide state.

The application currently manages:

* Cart state
* Wishlist state
* Theme state

Using Redux Toolkit keeps the state predictable and makes it easier to scale the application as more features are added.

## Future Improvements

Planned improvements include:

* User authentication
* User profile management
* Payment gateway integration
* Order placement and order history
* Notifications
* Product reviews and ratings
* Backend integration
* Database integration
* Admin dashboard
* Production deployment

## Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/your-feature
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Add your feature"
```

5. Push the branch

```bash
git push origin feature/your-feature
```

6. Open a Pull Request

## License

This project is created for learning and portfolio purposes.

## Author

**Shubham Jain**

GitHub: `https://github.com/shubhamjain-star`

---

If you found this project interesting, consider giving the repository a star!

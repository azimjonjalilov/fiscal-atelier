
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

// import pages
import ErrorPage from "./pages/errorPage/ErrorPage";

// import layouts
import RoutesLayout from "./layouts/RoutesLayout";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RoutesLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <h1>Dashboard</h1>,
        },
        {
          path: "transactions",
          element: <h1>Transactions</h1>,
        },
        {
          path: "users",
          element: <h1>users list</h1>,
        },
      ],
    },
    {
      path: "*",
      element: <h1>Page Not Found</h1>,
    },
  ]);
  return <RouterProvider router={router} />;

};

export default App;

import { RouterProvider, createBrowserRouter } from "react-router-dom";
import loadable from "@loadable/component";
import ProtectedRoute from "components/Containers/ProtectedRoute";

const Home = loadable(() => import("pages/user/Home"));
const Shop = loadable(() => import("pages/Shop"));
const ShopDetail = loadable(() => import("pages/ShopDetail"));
const Checkout = loadable(() => import("pages/Checkout"));
const Login = loadable(() => import("pages/Login"));
const Register = loadable(() => import("pages/Register"));
const MyOrders = loadable(() => import("pages/Account/MyOrders"));
const MyOrderDetail = loadable(() => import("pages/Account/MyOrderDetail"));
const MyAddresses = loadable(() => import("pages/Account/MyAddresses"));
const ManageAddress = loadable(() => import("pages/Account/ManageAddress"));
const MyAccount = loadable(() => import("pages/Account/MyAccount"));
const CheckoutSuccess = loadable(() => import("pages/CheckoutSuccess"));
const PaymentSuccess = loadable(() => import("pages/PaymentSuccess"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/shop",
    element: <Shop />,
  },
  {
    path: "/shop/:slug",
    element: <ShopDetail />,
  },
  {
    path: "/checkout",
    element: <Checkout />,
  },
  {
    path: "/checkout/success/:order_code",
    element: <CheckoutSuccess />,
  },
  {
    path: "/payment/success",
    element: <PaymentSuccess />,
  },
  {
    path: "/auth",
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path: "/my-account",
    element: <ProtectedRoute />,
    children: [
      {
        path: "orders",
        element: <MyOrders />,
      },
      {
        path: "orders/:order_code",
        element: <MyOrderDetail />,
      },
      { path: "addresses", element: <MyAddresses /> },
      {
        path: "addresses/:id/edit",
        element: <ManageAddress />,
      },
      {
        path: "addresses/create",
        element: <ManageAddress />,
      },

      {
        path: "",
        element: <MyAccount />,
      },
    ],
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}

import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import Gallery from "../pages/Gallery";
import PostDetail from "../pages/PostDetail";
import About from "../pages/About";
import Craft from "../pages/Craft";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import CrashPage from "../pages/CrashPage";
import PrivateRouter from "./PrivateRouter";

// Halaman admin diunduh hanya saat dibuka, jadi pengunjung biasa tidak ikut menanggungnya
const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Register"));
const AdminLayout = lazy(() => import("../pages/admin/AdminLayout"));
const Dashboard = lazy(() => import("../pages/admin/Dashboard"));
const Posts = lazy(() => import("../pages/admin/Posts"));
const Products = lazy(() => import("../pages/admin/Products"));
const Accounts = lazy(() => import("../pages/admin/Accounts"));
const AddPost = lazy(() => import("../pages/admin/AddPost"));
const AddProduct = lazy(() => import("../pages/admin/AddProduct"));
const AddAdmin = lazy(() => import("../pages/admin/AddAdmin"));

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <CrashPage />,
        children: [
            { index: true, element: <Home /> },
            { path: "products/:slug?", element: <Gallery /> },
            { path: "posts/:id", element: <PostDetail /> },
            { path: "about-us", element: <About /> },
            { path: "company", element: <Craft /> },
            { path: "contact-us", element: <Contact /> },
            { path: "login", element: <Login /> },
            { path: "user-register", element: <Register /> },
            { path: "*", element: <NotFound /> },
        ],
    },
    {
        path: "/dashboard",
        element: <PrivateRouter><Suspense><AdminLayout /></Suspense></PrivateRouter>,
        errorElement: <CrashPage />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "post-manage", element: <Posts /> },
            { path: "product-manage", element: <Products /> },
            { path: "manage-user", element: <Accounts /> },
            { path: "upload-post", element: <AddPost /> },
            { path: "upload-product", element: <AddProduct /> },
            { path: "admin-register", element: <AddAdmin /> },
            { path: "*", element: <NotFound /> },
        ],
    },
]);

export default router;

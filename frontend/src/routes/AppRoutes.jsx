import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetails from "../pages/ProductDetails/ProductDetails";
import Cart from "../pages/Cart/Cart";
import Wishlist from "../pages/Wishlist/Wishlist";
import Login from "../features/authentication/pages/Login";
import Register from "../features/authentication/pages/Register";
import Profile from "../pages/Profile/Profile";
import Account from "../pages/Profile/Account";
import Addresses from "../pages/Profile/Addresses";
import Checkout from "../pages/Checkout/Checkout";
import OrderConfirmation from "../pages/Order/OrderConfirmation";
import Orders from "../pages/Order/Orders";
import OrderDetails from "../pages/Order/OrderDetails";
import ForgotPassword from "../features/authentication/pages/ForgotPassword";
import ResetPassword from "../features/authentication/pages/ResetPassword";
import AdminRoute from "../features/authentication/routes/AdminRoute";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminLogin from "../features/authentication/pages/AdminLogin";
import ProtectedRoute from "../features/authentication/routes/ProtectedRoute";

function AppRoutes() {
    return (
        <Routes>
            {/* PUBLIC ROUTES */}

            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />

            <Route
                path="/products/:id"
                element={<ProductDetails />}
            />

            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            <Route path="/control-center/login" element={<AdminLogin />} />

            {/* CUSTOMER PROTECTED ROUTES */}

            <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<Profile />} />
                <Route path="/profile/account" element={<Account />} />
                <Route path="/profile/addresses" element={<Addresses />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route
                    path="/order-confirmation"
                    element={<OrderConfirmation />}
                />

                <Route path="/orders" element={<Orders />} />

                <Route
                    path="/orders/:orderId"
                    element={<OrderDetails />}
                />
            </Route>

            {/* ADMIN PROTECTED ROUTES */}

            <Route element={<AdminRoute />}>
                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />
            </Route>
        </Routes>
    );
}

export default AppRoutes;

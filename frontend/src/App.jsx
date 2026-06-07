import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import UsersPage from "./pages/UsersPage";
import StoresPage from "./pages/StoresPage";
import StoreList from "./pages/StoreList";
import OwnerDashboard
    from "./pages/OwnerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AddStore from "./pages/AddStore";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute>
                            <UsersPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/stores"
                    element={
                        <ProtectedRoute>
                            <StoresPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/stores"
                    element={
                        <ProtectedRoute>
                            <StoreList />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/owner"
                    element={
                        <ProtectedRoute>
                            <OwnerDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/register"
                    element={<Register />}
                />
                <Route
                    path="*"
                    element={
                        <h1>404 - Page Not Found</h1>
                    }
                />
                <Route
                    path="/admin/add-store"
                    element={
                        <ProtectedRoute>
                            <AddStore />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
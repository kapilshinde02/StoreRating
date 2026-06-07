import { Link } from "react-router-dom";

function Navbar() {

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                <Link
                    className="navbar-brand"
                    to="/"
                >
                    Store Rating System
                </Link>

                <div>

                    <Link
                        className="btn btn-outline-light me-2"
                        to="/admin"
                    >
                        Dashboard
                    </Link>

                    <Link
                        className="btn btn-outline-light me-2"
                        to="/admin/users"
                    >
                        Users
                    </Link>

                    <Link
                        className="btn btn-outline-light me-2"
                        to="/admin/stores"
                    >
                        Stores
                    </Link>

                    <Link
                        className="btn btn-warning me-2"
                        to="/admin/add-store"
                    >
                        Add Store
                    </Link>

                    <button
                        className="btn btn-danger"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

        </nav>

    );
}

export default Navbar;
import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AdminDashboard() {

    const [stats, setStats] = useState({});

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const response =
                    await api.get(
                        "/admin/dashboard",
                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }
                    );

                setStats(response.data);

            } catch (error) {

                console.log(error);

            }
        };

        fetchDashboard();

    }, []);

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h1 className="text-center text-primary">
                        Admin Dashboard
                    </h1>

                    <p className="text-center">
                        Welcome Admin 👋
                    </p>

                    <div className="row mt-4">

                        <div className="col-md-4">
                            <div className="card bg-primary text-white p-3">
                                <h3>{stats.totalUsers}</h3>
                                <p>Total Users</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card bg-success text-white p-3">
                                <h3>{stats.totalStores}</h3>
                                <p>Total Stores</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="card bg-warning text-dark p-3">
                                <h3>{stats.totalRatings}</h3>
                                <p>Total Ratings</p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default AdminDashboard;
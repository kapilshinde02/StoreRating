import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function AddStore() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token =
                localStorage.getItem("token");

            await api.post(
                "/stores",
                formData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert(
                "Store Created Successfully"
            );

            setFormData({
                name: "",
                email: "",
                address: ""
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Failed to create store"
            );

        }
    };

    return (
        <>
            <Navbar />

            <div className="container mt-5">

                <div className="card shadow p-4">

                    <h2 className="text-center mb-4">
                        Add Store
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="name"
                            placeholder="Store Name"
                            value={formData.name}
                            onChange={handleChange}
                        />

                        <input
                            className="form-control mb-3"
                            type="email"
                            name="email"
                            placeholder="Store Email"
                            value={formData.email}
                            onChange={handleChange}
                        />

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="address"
                            placeholder="Store Address"
                            value={formData.address}
                            onChange={handleChange}
                        />

                        <button
                            className="btn btn-success w-100"
                        >
                            Create Store
                        </button>

                    </form>

                </div>

            </div>

        </>
    );
}

export default AddStore;
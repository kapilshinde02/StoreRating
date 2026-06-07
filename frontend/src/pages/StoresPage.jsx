import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function StoresPage() {

    const [stores, setStores] =
        useState([]);

    useEffect(() => {

        const fetchStores =
            async () => {

                try {

                    const token =
                        localStorage.getItem(
                            "token"
                        );

                    const response =
                        await api.get(
                            "/admin/stores",
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`
                                }
                            }
                        );

                    setStores(
                        response.data
                    );

                } catch (error) {

                    console.log(error);
                }
            };

        fetchStores();

    }, []);

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h1 className="text-center text-primary mb-4">
                    Stores List
                </h1>

                <table className="table table-striped table-hover shadow">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Address</th>
                            <th>Ratings</th>
                        </tr>
                    </thead>

                    <tbody>

                        {stores.map((store) => (

                            <tr key={store.id}>

                                <td>{store.id}</td>

                                <td>{store.name}</td>

                                <td>{store.email}</td>

                                <td>{store.address}</td>

                                <td>
                                    {store.Ratings?.length || 0}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        </>
    );
}

export default StoresPage;
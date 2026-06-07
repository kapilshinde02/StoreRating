import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function UsersPage() {

    const [users, setUsers] =
        useState([]);

    useEffect(() => {

        const fetchUsers =
            async () => {

                try {

                    const token =
                        localStorage.getItem(
                            "token"
                        );

                    const response =
                        await api.get(
                            "/admin/users",
                            {
                                headers: {
                                    Authorization:
                                        `Bearer ${token}`
                                }
                            }
                        );

                    setUsers(
                        response.data
                    );

                } catch (error) {

                    console.log(error);
                }
            };

        fetchUsers();

    }, []);

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h1 className="text-center text-primary mb-4">
                    Users List
                </h1>

                <table className="table table-striped table-hover shadow">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Address</th>
                        </tr>
                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user.id}>

                                <td>{user.id}</td>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>{user.role}</td>

                                <td>{user.address}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        </>
    );
}

export default UsersPage;
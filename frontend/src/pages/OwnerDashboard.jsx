import { useEffect, useState } from "react";
import api from "../services/api";

function OwnerDashboard() {

    const [data, setData] = useState(null);

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await api.get(
                    "/owner/dashboard",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setData(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    if (!data) {
        return <h2>Loading...</h2>;
    }

    return (
        <div>

            <h1>
                Store Owner Dashboard
            </h1>

            <h2>
                Store:
                {data.storeName}
            </h2>

            <h2>
                Average Rating:
                {data.averageRating}
            </h2>

            <hr />

            <h2>
                Ratings Received
            </h2>

            <table border="1">

                <thead>

                    <tr>
                        <th>User</th>
                        <th>Email</th>
                        <th>Rating</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        data.ratings.map(
                            (item) => (

                                <tr
                                    key={item.id}
                                >

                                    <td>
                                        {item.User?.name}
                                    </td>

                                    <td>
                                        {item.User?.email}
                                    </td>

                                    <td>
                                        {item.rating}
                                    </td>

                                </tr>

                            )
                        )
                    }

                </tbody>

            </table>

        </div>
    );
}

export default OwnerDashboard;
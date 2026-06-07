import { useEffect, useState } from "react";
import api from "../services/api";

function StoreList() {

    const [stores, setStores] = useState([]);
    const [rating, setRating] = useState({});
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchStores();
    }, []);

    const fetchStores = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await api.get(
                    "/stores",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setStores(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    const submitRating =
        async (storeId) => {

            try {

                const token =
                    localStorage.getItem("token");

                await api.post(
                    "/ratings",
                    {
                        storeId,
                        rating: Number(
                            rating[storeId]
                        )
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

                alert(
                    "Rating Submitted Successfully"
                );

                fetchStores();

            } catch (error) {

                console.log(error);

                alert(
                    "Failed to submit rating"
                );

            }
        };

    const filteredStores =
        stores.filter(
            (store) =>
                store.name
                    .toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )
        );

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";

    };

    return (

        <div style={{ padding: "20px" }}>

            <h1>
                Store List
            </h1>

            <button
                onClick={logout}
            >
                Logout
            </button>

            <br />
            <br />

            <input
                type="text"
                placeholder="Search Store"
                value={search}
                onChange={(e) =>
                    setSearch(
                        e.target.value
                    )
                }
            />

            <br />
            <br />

            <table
                border="1"
                cellPadding="10"
            >

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Average Rating</th>
                        <th>Give Rating</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        filteredStores.map(
                            (store) => (

                                <tr
                                    key={store.id}
                                >

                                    <td>
                                        {store.name}
                                    </td>

                                    <td>
                                        {store.email}
                                    </td>

                                    <td>
                                        {store.address}
                                    </td>

                                    <td>
                                        {
                                            store.averageRating ||
                                            "No Ratings"
                                        }
                                    </td>

                                    <td>

                                        <input
                                            type="number"
                                            min="1"
                                            max="5"
                                            value={
                                                rating[
                                                store.id
                                                ] || ""
                                            }
                                            onChange={
                                                (e) =>
                                                    setRating({
                                                        ...rating,
                                                        [store.id]:
                                                            e.target.value
                                                    })
                                            }
                                        />

                                        <button
                                            onClick={() =>
                                                submitRating(
                                                    store.id
                                                )
                                            }
                                        >
                                            Submit
                                        </button>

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

export default StoreList;
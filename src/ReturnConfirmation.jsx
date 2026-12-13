
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import "./ReturnConfirmation.css";
import LogoutButton from "./comonents/LogoutButton";

export default function ReturnConfirmation({role}) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    if(role.toLowerCase() !== "admin"){
        navigate("/dashboard");
    } 

    // Fetch approved items that are not yet returned
    useEffect(() => {

        async function fetchItems() {
            try {
                const response = await fetch(
                    "http://localhost/backend/getReturnItems.php",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(result.message || "Failed to fetch items.");
                }

                setData(
                    Array.isArray(result.items) ? result.items : []
                );

            } catch (error) {
                console.error("Fetch error:", error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        }

        fetchItems();

    }, []);

    // Image URL
    const getImageURL = (image) => {
        return `http://localhost/backend/uploads/${image}`;
    };

    // Confirm returned item
    async function handleConfirm(itemId) {

        const confirmation = window.confirm(
            "Has the student successfully retrieved this item?"
        );

        if (!confirmation) return;

        try {

            const formData = new FormData();
            formData.append("item_id", itemId);

            const response = await fetch(
                "http://localhost/backend/confirmReturn.php",
                {
                    method: "POST",
                    credentials: "include",
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to confirm return.");
            }

            // Remove item from React state
            setData(previous =>
                previous.filter(
                    item => Number(item.item_id) !== Number(itemId)
                )
            );

            alert(result.message);

        } catch (error) {
            console.error("Return error:", error);
            alert(error.message);
        }
    }

    if (loading) {
        return <p>Loading items...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="dashboard-layout">

             {/* Sidebar */}
             <aside className="sidebar">
            
               <div className="sidebar-nav">
                    <Link to="/dashboard">Dashboard</Link>
                 </div>
            
                <div className="sidebar-nav">
                    <Link to="/upload">Upload</Link>
                </div>
            
                <div className="sidebar-nav">
                     <Link to="/approveaccount">Approved Accounts</Link>
                </div>
            
            
                <div className="sidebar-nav">
                    <Link to="/adminapprovalitem">Item Approval</Link>
                 </div>
            
                <div className="sidebar-nav">
                    <Link to="/returnconfirmation">Return Confirmation</Link>
                 </div>
            
                 <div className="sidebar-nav">
                  <LogoutButton></LogoutButton>
                 </div>
                    
             </aside>
            <main className="dashboard-content">

                <h2>Return Confirmation</h2>

                {data.length === 0 ? (
                    <p>No items waiting for return confirmation.</p>
                ) : (

                    <section className="items-grid">

                        {data.map((item) => (

                            <div
                                className="item-card"
                                key={item.item_id}
                            >

                                <div className="item-image">

                                    {item.image_path ? (
                                        <img
                                            src={getImageURL(item.image_path)}
                                            alt={item.item_name}
                                        />
                                    ) : (
                                        <span>No Image</span>
                                    )}

                                </div>

                                <div className="item-info">

                                    <h3>{item.item_name}</h3>

                                    <p>
                                        Date: {item.item_date}
                                    </p>

                                    <p>
                                        Type: {item.item_type}
                                    </p>

                                    <p>
                                        Location: {item.location}
                                    </p>

                                    <p>
                                        Description: {item.description}
                                    </p>

                                    <p>
                                        Status: {item.return_status}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => handleConfirm(item.item_id)}
                                    >
                                        Confirm Returned
                                    </button>

                                </div>

                            </div>

                        ))}

                    </section>

                )}

            </main>

        </div>
    );
}


import { useEffect, useState } from "react";
import "./Dashboard.css";
import LogoutButton from "./comonents/LogoutButton";

export default function Dashboard({role}) {
   

    const [selectedItem, setSelectedItem] = useState(null);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const isAdmin = role.toLowerCase() === "admin";

    useEffect(() => {
        async function getApprovedItems() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "http://localhost/backend/getApprovedItems.php",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.status) {
                    throw new Error(
                        result.message || "Unable to retrieve approved items."
                    );
                }

                console.log("Approved items:", result.items);

                setData(
                    Array.isArray(result.items)
                        ? result.items
                        : []
                );

            } catch (error) {
                console.error("Dashboard error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        getApprovedItems();
    }, []);

    // Image URL
    const getImageURL = (image) => {
        return `http://localhost/backend/uploads/${image}`;
    };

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

                 {isAdmin && 
                      <div className="sidebar-nav">
                       <Link to="/approveaccount">Approved Accounts</Link>
                     </div>
                 }

                 {isAdmin && 
                   <div className="sidebar-nav">
                   <Link to="/adminapprovalitem">Item Approval</Link>
                 </div>

                 }

                
                {isAdmin && 
                <div className="sidebar-nav">
                  <Link to="/returnconfirmation">Return Confirmation</Link>
                 </div>
                }
                
               <div className="sidebar-nav">
                    <LogoutButton></LogoutButton>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-content">

                <h1>Lost and Found Items</h1>

                {loading && (
                    <p>Loading approved items...</p>
                )}

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!loading && !error && data.length === 0 && (
                    <p>No approved items available.</p>
                )}

                <section className="items-grid">

                    {data.map((items) => (
                        <button
                            key={items.item_id}
                            type="button"
                            className="item-card"
                            onClick={() => setSelectedItem(items)}
                        >

                            <div className="item-image">
                                {items.image_path ? (
                                    <img
                                        src={getImageURL(items.image_path)}
                                        alt={items.itemName}
                                    />
                                ) : (
                                    <span>No Image</span>
                                )}
                            </div>

                            <div className="item-info">
                                <h3>{items.item_name}</h3>
                                <p>▦ {items.created_at}</p>
                                <p>Type: {items.item_type}</p>
                                 <p>Status: {items.return_status}</p>
                            </div>

                        </button>
                    ))}

                </section>

            </main>

            {/* ITEM DETAILS MODAL */}
            {selectedItem && (
                <div
                    className="modal-overlay"
                    onClick={() => setSelectedItem(null)}
                >
                    <div
                        className="modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="modal-close"
                            onClick={() => setSelectedItem(null)}
                        >
                            &times;
                        </button>

                        <h2>Item Details</h2>

                        {selectedItem.image_path ? (
                            <img
                                className="modal-image"
                                src={getImageURL(selectedItem.image_path)}
                                alt={selectedItem.itemName}
                            />
                        ) : (
                            <p>No Image Available</p>
                        )}

                        <div className="modal-info">
                            <h3>{selectedItem.itemName}</h3>

                            <p>
                                <strong>Date:</strong> {selectedItem.created_at}
                            </p>

                            <p>
                                <strong>Type:</strong> {selectedItem.item_type}
                            </p>

                            <p>
                                <strong>Location:</strong> {selectedItem.location}
                            </p>

                            <p>
                                <strong>Description:</strong>{" "}
                                {selectedItem.description}
                            </p>

                            <p>
                                <strong>Upload ID:</strong>{" "}
                                {selectedItem.item_id}
                            </p>

                            
                            <p>
                                <strong>Status:</strong>{" "}
                                {selectedItem.return_status}
                            </p>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}

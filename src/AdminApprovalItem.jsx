
import { useEffect, useState } from "react";
import "./AdminItemApproval.css";
import { useNavigate } from "react-router";
import LogoutButton from "./comonents/LogoutButton";

export default function AdminItemApproval({role}) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [processingId, setProcessingId] = useState(null);
    const navigate = useNavigate();

   

    if(role.toLowerCase() !== "admin"){
        navigate("/dashboard");
    } 

    const API = "http://localhost/backend/";

    async function getPendingItems() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                `${API}getPendingItems.php`,
                {
                    method: "GET",
                    credentials: "include"
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || "Unable to retrieve items.");
            }

            setItems(result.items || []);

        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDecision(itemId, decision) {
        const remarks = window.prompt(
            `Enter remarks for ${decision.toLowerCase()}:`
        );

        if (remarks === null) return;

        setProcessingId(itemId);
        setError("");

        const formData = new FormData();

        formData.append("item_id", itemId);
        formData.append("decision", decision);
        formData.append("remarks", remarks);

        try {
            const response = await fetch(
                `${API}approveItem.php`,
                {
                    method: "POST",
                    credentials: "include",
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok || !result.status) {
                throw new Error(result.message || "Unable to process item.");
            }

            // Remove reviewed item from pending list.
            setItems(prev =>
                prev.filter(item => item.item_id !== itemId)
            );

        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setProcessingId(null);
        }
    }

    useEffect(() => {
        getPendingItems();
    }, []);


   
    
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

        {/* Main Item Approval */}
        <main className="approval-page">

            <div className="approval-header">
                <div>
                    <h1>Item Approval</h1>
                    <p>Review student lost and found submissions.</p>
                </div>

                <button
                    className="refresh-btn"
                    onClick={getPendingItems}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Refresh"}
                </button>
            </div>

            <div className="approval-summary">
                <h3>Pending Submissions</h3>
                <span>{items.length}</span>
            </div>

            {error && (
                <p className="approval-error">{error}</p>
            )}

            {loading ? (
                <p className="approval-message">Loading submissions...</p>
            ) : items.length === 0 ? (
                <p className="approval-message">
                    No pending submissions available.
                </p>
            ) : (

                <div className="approval-grid">

                    {items.map(item => (

                        <article
                            className="approval-card"
                            key={item.item_id}
                        >

                            <div className="approval-image">
                                <img
                                    src={`http://localhost/backend/uploads/${item.image_path}`}
                                    alt={item.item_name}
                                />
                            </div>

                            <div className="approval-content">

                                <div className="approval-card-header">
                                    <h2>{item.item_name}</h2>

                                    <span className="pending-badge">
                                        Pending
                                    </span>
                                </div>

                                <p className="item-description">
                                    {item.description}
                                </p>

                                <div className="item-information">
                                    <p>
                                        <strong>Type:</strong> {item.item_type}
                                    </p>

                                    <p>
                                        <strong>Location:</strong> {item.location}
                                    </p>

                                    <p>
                                        <strong>Date:</strong> {item.item_date}
                                    </p>

                                    <p>
                                        <strong>Uploaded by:</strong>{" "}
                                        {item.firstname} {item.lastname}
                                    </p>

                                    <p>
                                        <strong>Email:</strong> {item.email}
                                    </p>
                                </div>

                                <div className="approval-actions">

                                    <button
                                        className="approve-btn"
                                        onClick={() =>
                                            handleDecision(
                                                item.item_id,
                                                "Approved"
                                            )
                                        }
                                        disabled={processingId !== null}
                                    >
                                        {processingId === item.item_id
                                            ? "Processing..."
                                            : "Approve"}
                                    </button>

                                    <button
                                        className="reject-btn"
                                        onClick={() =>
                                            handleDecision(
                                                item.item_id,
                                                "Rejected"
                                            )
                                        }
                                        disabled={processingId !== null}
                                    >
                                        Reject
                                    </button>

                                </div>

                            </div>

                        </article>

                    ))}

                </div>
            )}

        </main>

    </div>
);

}


import { useEffect, useState } from "react";
import "./Admin.css";
import LogoutButton from "./comonents/LogoutButton";
import { useNavigate } from "react-router";

const API = "http://localhost/backend/";

export default function AdminApproval({role}) {
    const navigate = useNavigate();
    
    if(role.toLowerCase() !== "admin"){
        navigate("/dashboard");
    } 


    const [users, setUsers] = useState([]);
    const [history, setHistory] = useState([]);
    const [filter, setFilter] = useState("Pending");

    const [selected, setSelected] = useState(null);
    const [remarks, setRemarks] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // Fetch pending accounts
    async function fetchPending() {

        try {

            const response = await fetch(
                `${API}getPending.php`,
                { credentials: "include" }
            );

            const data = await response.json();

            if (!response.ok || !data.status) {
                throw new Error(data.message);
            }

            setUsers(data.users);

        } catch (error) {
            setError(error.message);
        }
    }

    // Fetch approval history
    async function fetchHistory() {

        try {

            const response = await fetch(
                `${API}getApprovalHistory.php`,
                { credentials: "include" }
            );

            const data = await response.json();

            if (!response.ok || !data.status) {
                throw new Error(data.message);
            }

            setHistory(data.history);

        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        fetchPending();
        fetchHistory();
    }, []);

    // Approve or reject
    async function handleDecision() {

        if (!selected || loading) return;

        try {

            setLoading(true);
            setError("");
            setSuccess("");

            const response = await fetch(
                `${API}approveAccount.php`,
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId: selected.user_id,
                        decision: selected.decision,
                        remarks: remarks
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.status) {
                throw new Error(data.message);
            }

            setSuccess(data.message);
            setSelected(null);
            setRemarks("");

            await Promise.all([
                fetchPending(),
                fetchHistory()
            ]);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const approvedCount = history.filter(
        item => item.decision === "Approved"
    ).length;

    const rejectedCount = history.filter(
        item => item.decision === "Rejected"
    ).length;

   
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

        {/* Main Account Approval Content */}
        <main className="approval-page">

            <header className="approval-header">
                <div>
                    <h1>Account Approval</h1>
                    <p>Review and manage user registrations.</p>
                </div>

                <button
                    className="refresh-btn"
                    disabled={loading}
                    onClick={() => {
                        fetchPending();
                        fetchHistory();
                    }}
                >
                    Refresh
                </button>
            </header>

            {/* Statistics */}
            <section className="approval-stats">

                <article className="stat-card">
                    <span>Pending</span>
                    <h2>{users.length}</h2>
                </article>

                <article className="stat-card">
                    <span>Approved</span>
                    <h2 className="approved-count">
                        {approvedCount}
                    </h2>
                </article>

                <article className="stat-card">
                    <span>Rejected</span>
                    <h2 className="rejected-count">
                        {rejectedCount}
                    </h2>
                </article>

            </section>

            {/* Tabs */}
            <nav className="approval-tabs">

                <button
                    className={filter === "Pending" ? "active" : ""}
                    onClick={() => setFilter("Pending")}
                >
                    Pending Requests
                </button>

                <button
                    className={filter === "History" ? "active" : ""}
                    onClick={() => setFilter("History")}
                >
                    Approval History
                </button>

            </nav>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {success && (
                <p className="success-message">{success}</p>
            )}

            {/* Pending accounts */}
            {filter === "Pending" && (

                <section className="approval-content">

                    {users.length === 0 ? (
                        <div className="empty-state">
                            <h3>No pending registrations</h3>
                            <p>There are no accounts awaiting approval.</p>
                        </div>
                    ) : (

                        users.map(user => (

                            <article
                                className="user-card"
                                key={user.user_id}
                            >

                                <div className="user-info">

                                    <h3>
                                        {user.firstname} {user.lastname}
                                    </h3>

                                    <p>{user.email}</p>

                                    <span>
                                        ID: {user.user_id} · {user.role_name}
                                    </span>

                                    <span>
                                        Registered: {user.created_at}
                                    </span>

                                </div>

                                <span className="pending-badge">
                                    Pending
                                </span>

                                <div className="user-actions">

                                    <button
                                        className="approve-btn"
                                        disabled={loading}
                                        onClick={() => setSelected({
                                            user_id: user.user_id,
                                            name: `${user.firstname} ${user.lastname}`,
                                            decision: "Approved"
                                        })}
                                    >
                                        Approve
                                    </button>

                                    <button
                                        className="reject-btn"
                                        disabled={loading}
                                        onClick={() => setSelected({
                                            user_id: user.user_id,
                                            name: `${user.firstname} ${user.lastname}`,
                                            decision: "Rejected"
                                        })}
                                    >
                                        Reject
                                    </button>

                                </div>

                            </article>

                        ))
                    )}

                </section>
            )}

            {/* Approval History */}
            {filter === "History" && (

                <section className="approval-content">

                    {history.length === 0 ? (
                        <div className="empty-state">
                            <h3>No approval history</h3>
                        </div>
                    ) : (

                        history.map(item => (

                            <article
                                className="user-card"
                                key={item.approval_id}
                            >

                                <div className="user-info">

                                    <h3>
                                        {item.firstname} {item.lastname}
                                    </h3>

                                    <p>{item.email}</p>

                                    <span>
                                        Reviewed by: {item.admin_name}
                                    </span>

                                    <span>
                                        {item.approved_at}
                                    </span>

                                </div>

                                <span className={
                                    item.decision === "Approved"
                                        ? "approved-badge"
                                        : "rejected-badge"
                                }>
                                    {item.decision}
                                </span>

                                <p className="history-remarks">
                                    {item.remarks || "No remarks"}
                                </p>

                            </article>

                        ))
                    )}

                </section>
            )}

            {/* Confirmation Modal */}
            {selected && (

                <div className="modal-overlay">

                    <div className="approval-modal">

                        <h2>{selected.decision} Account</h2>

                        <p>
                            Are you sure you want to
                            {" "}{selected.decision.toLowerCase()}
                            {" "}{selected.name}?
                        </p>

                        <label htmlFor="remarks">
                            Remarks
                        </label>

                        <textarea
                            id="remarks"
                            maxLength={200}
                            value={remarks}
                            onChange={e => setRemarks(e.target.value)}
                            placeholder="Enter remarks..."
                        />

                        <div className="modal-actions">

                            <button
                                className="cancel-btn"
                                disabled={loading}
                                onClick={() => {
                                    setSelected(null);
                                    setRemarks("");
                                }}
                            >
                                Cancel
                            </button>

                            <button
                                className={
                                    selected.decision === "Approved"
                                        ? "approve-btn"
                                        : "reject-btn"
                                }
                                disabled={loading}
                                onClick={handleDecision}
                            >
                                {loading ? "Processing..." : "Confirm"}
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </main>

    </div>
);

}

import { useState } from "react"
import "./Upload.css";
import { useNavigate } from "react-router";
import LogoutButton from "./LogoutButton";

export default function Upload({role}) {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const isAdmin = role.toLowerCase() === "admin";
  async function handleUpload(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const file = formData.get("myImage");

    if (file && file instanceof File) {
      const newFile = new File(
        [file],
        file.name.toLowerCase(),
        { type: file.type }
      );

      formData.set("myImage", newFile);
    }

    try {
      const response = await fetch(
        "http://localhost/backend/upload.php",
        {
           method: "POST",
          body: formData,
          credentials: "include"
        }
      );

      const data = await response.json();
      console.log(data);
      setMessage(data.message);
      if(data.sucesss){
        navigate("/dashboard");
      }

    } catch (error) {
      console.error("Upload failed:", error);
    }
  }

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    if (image) {
      URL.revokeObjectURL(image);
      setImage(null);
    }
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

      {/* Upload Content */}
      <main className="upload-page">

        <section className="upload-card">

          <h1>UPLOAD LOST ITEM</h1>

          <form
            onSubmit={handleUpload}
            encType="multipart/form-data"
          >

            <div className="upload-row">

              <input
                type="text"
                name="itemName"
                placeholder="Item Name"
                required
              />

              <input
                type="text"
                name="itemType"
                placeholder="Item Type"
                required
              />

            </div>

            <textarea
              name="description"
              placeholder="Description"
              required
            />

            <textarea
              name="location"
              placeholder="Location"
              required
            />

            <input
              className="date-input"
              type="date"
              name="date"
              required
            />

            <div className="image-upload">

              <label htmlFor="myImage" className="image-label">

                {image ? (
                  <img src={image} alt="Preview" />
                ) : (
                  <span>Upload Image</span>
                )}

              </label>

              <input
                type="file"
                id="myImage"
                name="myImage"
                accept="image/*"
                onChange={handleImage}
                hidden
                required={!image}
              />

              {image && (
                <button
                  type="button"
                  className="remove-image"
                  onClick={removeImage}
                >
                  remove
                </button>
              )}

            </div>

            {message && <p>{message}</p>}

            <button type="submit" className="upload-button">
              UPLOAD
            </button>

          </form>

        </section>

      </main>

    </div>
);
}
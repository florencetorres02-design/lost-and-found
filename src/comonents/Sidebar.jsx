

export default function sidebar(){


return(
   <aside className="sidebar">
     <div className="sidebar-nav"><img src="" alt="" /><a href="/upload">upload</a></div>
     <div className="sidebar-nav"><img src="" alt="" /><a href="/myupload">My Uploads</a></div>
     
     <div className="sidebar-nav">
        {
          role == "admin" ?  <div> <img src="" alt="" /><a href="/approveaccount">Approved Accounts</a></div> : null

        }
     </div>
     
     <div className="sidebar-nav">
        {
          role == "admin" ?  <div> <img src="" alt="" /><a href="/returnconfirmation">Return Confirmation</a></div> : null
        }
     </div>
     
     <div className="sidebar-nav">
        <div> <img src="" alt="" /><a href="/returnconfirmation">Logout</a></div> 
     </div>
   </aside>
 )

}
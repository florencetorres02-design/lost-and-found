import { use, useEffect, useState } from "react"
import { useParams } from "react-router"


export default function User(){
   const {userId} = useParams();
   const [Id, setID] = useState(0);
   const [searched, setSearch] = useState(null);
   const [userdata, setUserData] = useState({});


   useEffect( () => {
    async function fetchUser() {
        try{
            const response = await fetch("/userData.json");
           
            if(!response.ok){
                throw new Error("failed");
            }
            const data = await response.json();
            setUserData(data.users[userId]);
           }catch(error){
            console.log(error)
        } 
    }
    fetchUser()
   },[]);

  
   const handleSubmit = useCallback((e) => {
        e.preventDefault();

        console.log("Submitted:", searched);
    }, [searched]);
  
   return(
    <>
     <h1>User Dateails Id:{userdata.id}</h1>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={searched}
                onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">Submit</button>
        </form>
       
       {
        userId.id && (
             <ul>
             <li>{userdata.username}</li>
             <li>{userdata.age}</li>
             </ul>
        )
      }
    </>
   )
   //when Use this return and refresh my fetch() didn't

  

}
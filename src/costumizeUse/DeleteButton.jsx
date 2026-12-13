import Upload from "../comonents/Upload";


export default function DeleteButton({uploadId}){
    
    async function Delete() {
        try{
            const response = await fetch("http://localhost/backend/Delete.php", {
                method: "DELETE",
                headers:{
                     Accept: "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    uploadId:uploadId
                })
            });

            if(!response.ok) throw new Error(response.status);
            
            const result = await response.json();
            console.log(result)

        }catch(error){
          console.log("error message");
        }

        console.log(uploadId)
    }

    return <button onClick={Delete}>Delete</button>
   
}

import { useEffect, useState } from "react"
import DeleteButton from "./DeleteButton"

export default function Pending({link}){
    const [data, setData] = useState([]);


     useEffect(() => {
    async function upload() {
        try {
            console.log("Fetching:", link);

            const response = await fetch(link);

            console.log("Status:", response.status);

            if (!response.ok) {
                throw new Error(response.status);
            }

            const result = await response.json();

            console.log("PHP Response:", result.upload);

            setData(result.upload);

        } catch (error) {
            console.log("Message:", error);
        }
    }

    upload();
}, [link]);

    console.log(data);

    return (
    <div>
        <h1>Pending</h1>

        {data.map(item => (
            <div key={item.upload_id}>
                <h3>{item.itemName}</h3>
                <p>{item.upload_id}</p>
                <img src={`http://localhost/backend/uploads/${item.image.toLowerCase()}`} alt={item.image} height={200} width={200} />
            </div>
        ))}
    </div>
);

    
}
import { useState, useEffect } from "react";

export default function useFetches(link) {

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    useEffect(() => {
        async function fetching() {
            try {
                setLoading(true);

                const response = await fetch(link, {
                    method: "GET",
                    headers: {
                        Accept: "application/json"
                    },
                    credentials: "include"
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch");
                }

                const result = await response.json();

                console.log("API Result:", result);

                setData(result);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetching();
    }, [link]);

  

    return { data, loading, error };
}
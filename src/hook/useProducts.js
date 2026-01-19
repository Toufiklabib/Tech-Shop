import { useEffect, useState } from "react";

const useProducts = (url) => {

    const [loading, setLoading] = useState({
        state: false,
        message: ""
    });

    const [error, setError] = useState(null);
    const [productsData, setProductsData] = useState(null);

    useEffect(() => {
        if (!url) return;

        const fetchData = async () => {

            try {
                setLoading({
                    state: true,
                    message: "Data Fetching..."
                });

                setError(null);

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`Fetching Error ${response.status}`);
                }

                const data = await response.json();
                setProductsData(data);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading({
                    state: false,
                    message: ""
                });
            }
        };

        fetchData();

    }, [url]);

    return {
        loading,
        error,
        productsData
    };
};

export default useProducts;

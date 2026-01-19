import { useEffect, useState } from "react";

export default function useCategory(url) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        setLoading(true);

        let response = await fetch(url);

        if (!response.ok) {
          throw new Error("Category List are Not Found ");
        }
        let data = await response.json();

        setCategories(data.data);
      } catch (err) {

        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [url]);

  return {
    categories,
    loading,
    error,
  };
}

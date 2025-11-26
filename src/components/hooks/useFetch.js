import axios from "axios";
import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return; // No hacer nada si no hay URL

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        setData(null);

        const response = await axios.get(url);

        // ✅ Buscar canciones (track)
        if (response.data.track) {
          setData(response.data);
        } else {
          setData(response.data.artists || response.data.track || []); // estructura consistente
        }

      } catch (err) {
        setError(err);
        setData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, isLoading, error };
};

export default useFetch;
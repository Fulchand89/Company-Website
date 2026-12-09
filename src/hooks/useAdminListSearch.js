import { useEffect, useState } from "react";

export function useAdminListSearch(searchTerm, setPage) {
  const [query, setQuery] = useState(searchTerm);

  useEffect(() => {
    if (searchTerm === query) return;

    const timeout = setTimeout(() => {
      setPage(1);
      setQuery(searchTerm);
    }, 250);

    return () => clearTimeout(timeout);
  }, [query, searchTerm, setPage]);

  return query;
}

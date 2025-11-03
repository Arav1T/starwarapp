import { useState, useEffect } from "react";
import { api } from "../utils/fetcher";

export type Character = {
  name: string;
  height: string;
  mass: string;
  homeworld: string;
  species?: string[];
  films: string[];
  birth_year: string;
  url: string;
};

export const useCharacters = () => {
  const [data, setData] = useState<Character[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [previous, setPrevious] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageUrl, setPageUrl] = useState("/people/");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    api
      .get(pageUrl)
      .then((res) => {
        if (cancelled) return;
        setData(res.data.results);
        setNext(res.data.next);
        setPrevious(res.data.previous);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [pageUrl]);

  return { data, next, previous, loading, error, setPageUrl, setLoading };
};

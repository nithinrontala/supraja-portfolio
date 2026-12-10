import { PropsWithChildren, useEffect, useState } from "react";
import Loading from "../components/Loading";
import { LoadingContext, LoadingType } from "./LoadingContext";
import { setProgress } from "../components/utils/loadingProgress";

export const LoadingProvider = ({ children }: PropsWithChildren) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loading, setLoading] = useState(0);

  useEffect(() => {
    const progress = setProgress((value) => setLoading(value));
    const timer = setTimeout(() => {
      progress.loaded();
    }, 150);

    return () => {
      clearTimeout(timer);
      progress.clear();
    };
  }, []);

  const value: LoadingType = {
    isLoading,
    setIsLoading,
    setLoading,
  };

  return (
    <LoadingContext.Provider value={value}>
      {isLoading && <Loading percent={loading} />}
      <main className="main-body">{children}</main>
    </LoadingContext.Provider>
  );
};

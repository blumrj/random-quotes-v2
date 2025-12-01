import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import useLocalStorageState from "./hooks/useLocalStorageState";
import { getQuote } from "./utils/quotes";
import type { QuoteType } from "./types/Quote";

function App() {
  const [currentTheme, setCurrentTheme] = useLocalStorageState<string>(
    "quote-theme",
    "emerald"
  );
  const [currentCategory, setCurrentCategory] = useLocalStorageState<string>(
    "quote-category",
    "all"
  );

  const [quote, setQuote] = useState<QuoteType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleNewQuote = async (category:string='all', endpoint:string="/randomquotes") => {
    console.log(category);
    
    
    let cancelled = false;
    const fullEndpoint = category === 'all' ? endpoint : `${endpoint}?categories=${category}`
    try {
      setLoading(true)
      const data = await getQuote(fullEndpoint);
      if (!cancelled) setQuote(data);
    } catch (error) {
      if (!cancelled) setError(String(error));
    } finally {
      if (!cancelled) setLoading(false);
      cancelled = true
    }
  };

  useEffect(() => {
    handleNewQuote(currentCategory)
  }, [currentCategory]);

  const handleThemeChange = (theme: string) => {
    setCurrentTheme(theme);
  };
  const handleCategoryChange = (category: string) => {
    setCurrentCategory(category);
  };

  return (
    <div className=" overflow-hidden">
      <Header
        currentTheme={currentTheme}
        currentCategory={currentCategory}
        handleCategoryChange={handleCategoryChange}
        handleThemeChange={handleThemeChange}
      />
      <Hero
        quote={quote}
        error={error}
        loading={loading}
        handleNewQuote={() => handleNewQuote(currentCategory)}
      />
    </div>
  );
}

export default App;

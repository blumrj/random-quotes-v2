import type { QuoteType } from "../types/Quote";
import QuoteCard from "./QuoteCard";

type HeroPropTypes = {
  quote: QuoteType | null;
  error?: string | null;
  loading: boolean;
  handleNewQuote: () => void;
};

const Hero = ({ quote, error, loading, handleNewQuote }: HeroPropTypes) => {
  return (
    <div className="hero relative min-h-screen bg-accent">
      <div className="dynamic-gradient"></div>

      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          {loading ? (
            <span className="loading loading-dots loading-lg"></span>
          ) : (
            <QuoteCard
              quote={quote}
              error={error}
              handleNewQuote={handleNewQuote}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;

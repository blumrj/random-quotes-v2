import type { QuoteType } from "../types/Quote";

type QuoteCardPropTypes = {
  quote: QuoteType | null;
  error?: string | null;
  loading?: boolean;
  handleNewQuote: () => void;
};

const QuoteCard = ({ quote, error, handleNewQuote }: QuoteCardPropTypes) => {
  if (error) return <div className="text-error">Error: {error}</div>;
  if (!quote) return <span className="loading loading-dots loading-lg"></span>;

  return (
    <div className="hover-3d relative">
      {/* Glow behind card */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-40 bg-linear-to-br from-primary/40 via-accent/30 to-secondary/40"></div>

      <div className="card glass w-full max-w-sm md:max-w-md lg:max-w-lg shadow-xl backdrop-blur-lg mx-auto">
        <div className="card-body text-primary-content space-y-4">
          {/* Quote text */}
          <p className="text-xl font-medium leading-relaxed italic tracking-wide">
            “{quote.quote}”
          </p>

          {/* Author */}
          <p className="text-right text-sm opacity-80 font-semibold">
            - {quote.author}
          </p>

          {/* Separator */}
          <div className="divider my-1 opacity-30"></div>

          {/* Actions */}
          <div className="card-actions justify-end pt-2">
            <button
              className="btn btn-primary btn-sm px-4 transition-all duration-200 hover:brightness-110"
              onClick={() => handleNewQuote()}
            >
              New Quote
            </button>
          </div>
        </div>
      </div>

      {/* 3D effect layers */}
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
};

export default QuoteCard;

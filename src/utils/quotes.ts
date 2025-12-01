import type { QuoteType } from "../types/Quote";
import customAxiosInstance from "./axios";

export const getQuote = async (
  endpoint: string
): Promise<QuoteType | null> => {
  const { data } = await customAxiosInstance.get<QuoteType | QuoteType[]>(
    endpoint
  );

  if (!data) return null;
  if (Array.isArray(data)) return data[0] ?? null;
  return data;
};

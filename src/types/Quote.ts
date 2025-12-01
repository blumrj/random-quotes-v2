import type { CategoriesType } from "./Categories"

export type QuoteType = {
    quote: string,
    author: string,
    work: string,
    categories: CategoriesType
}
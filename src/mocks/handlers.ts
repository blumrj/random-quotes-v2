import { http, HttpResponse } from "msw";

const BASE = import.meta.env.VITE_API_BASE_URL ?? "";

export const handlers = [
  http.get(`${BASE}/quoteoftheday`, () => {
    return HttpResponse.json([
      {
        quote:
          "You be good. That's your business. The rest, leave to God. That's his business.",
        author: "Fakeer Ishavardas",
        work: "",
        categories: ["faith", "wisdom", "life"],
      },
    ]);
  }),

  http.get(`${BASE}/randomquotes`, async () => {
    return HttpResponse.json([
      {
        quote:
          "You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.",
        author: "William W. Purkey",
        work: "",
        categories: ["love", "life", "happiness", "inspirational"],
      },
    ]);
  }),
];

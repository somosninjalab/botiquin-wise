import { createFileRoute } from "@tanstack/react-router";
import { disconnectedPriceResponse } from "@/lib/price-source-disconnected";

export const Route = createFileRoute("/api/public/search-prices")({
  server: {
    handlers: {
      GET: () => disconnectedPriceResponse(),
    },
  },
});

/** Explicit unavailable response: no network requests or historical-data writes. */
export function disconnectedPriceResponse(): Response {
  return Response.json(
    {
      ok: false,
      disconnected: true,
      count: 0,
      products: [],
      error: "La fuente de precios está desconectada. Las consultas de precios actualizados no están disponibles por el momento.",
    },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}
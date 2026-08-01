export function parsePagination(page?: string, limit?: string) {
  return {
    page: page !== undefined ? Number(page) : undefined,
    limit: limit !== undefined ? Number(limit) : undefined,
  };
}

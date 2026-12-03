export const MAX_TRAIT_RESULTS = 3;

/**
 * Đếm số đặc điểm đã tích khớp với từng loại; trả tối đa 3 loại khớp nhiều nhất.
 * selected: Set các id đặc điểm; typeTraits: { [typeId]: id đặc điểm[] }.
 */
export function scoreTraits(selected, typeTraits) {
  return Object.entries(typeTraits)
    .map(([typeId, traitIds], order) => ({
      typeId,
      matched: traitIds.filter((id) => selected.has(id)),
      total: traitIds.length,
      order
    }))
    .filter((r) => r.matched.length > 0)
    .sort(
      (a, b) =>
        b.matched.length - a.matched.length ||
        b.matched.length / b.total - a.matched.length / a.total ||
        a.order - b.order
    )
    .slice(0, MAX_TRAIT_RESULTS)
    .map(({ typeId, matched, total }) => ({ typeId, matched, total }));
}

export function scoreProspect(input: {
  acreageFit: number;
  zoningMatch: number;
  access: number;
  market: number;
  status: number;
  reachability: number;
}) {
  const w = { acreageFit: .2, zoningMatch: .25, access: .1, market: .25, status: .1, reachability: .1 };
  return (
    input.acreageFit*w.acreageFit +
    input.zoningMatch*w.zoningMatch +
    input.access*w.access +
    input.market*w.market +
    input.status*w.status +
    input.reachability*w.reachability
  );
}

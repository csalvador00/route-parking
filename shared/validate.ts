// Validações 1–3 do modelo + rota interna (Dijkstra sobre o grafo).
import type { CirculationEdge, HandyParkingData, Reservation } from './model.ts';

function adjacency(edges: CirculationEdge[]): Map<string, { to: string; lengthM: number }[]> {
  const map = new Map<string, { to: string; lengthM: number }[]>();
  const add = (from: string, to: string, lengthM: number) => {
    const list = map.get(from) ?? [];
    list.push({ to, lengthM });
    map.set(from, list);
  };
  for (const e of edges) {
    add(e.fromNodeId, e.toNodeId, e.lengthM);
    if (!e.oneWay) add(e.toNodeId, e.fromNodeId, e.lengthM);
  }
  return map;
}

/** Rota da entrada do check-in (entryNodeId) até o nó de acesso da vaga.
 * Sem entryNodeId, usa a primeira entrada (validação de publicação).
 * Retorna os nós, ou null se isolada ou se a entrada não for do estacionamento. */
export function findRoute(
  data: HandyParkingData, parkingLotId: string, spotId: string, entryNodeId?: string,
): string[] | null {
  const spot = data.spots.find((s) => s.id === spotId);
  const levelIds = new Set(data.levels.filter((l) => l.parkingLotId === parkingLotId).map((l) => l.id));
  const entrance = entryNodeId
    ? data.nodes.find((n) => n.id === entryNodeId && n.type === 'entrance' && levelIds.has(n.levelId))
    : data.nodes.find((n) => n.type === 'entrance' && levelIds.has(n.levelId));
  if (!spot || !entrance) return null;

  const graph = adjacency(data.edges);
  const dist = new Map<string, number>([[entrance.id, 0]]);
  const prev = new Map<string, string>();
  const queue = [entrance.id];
  while (queue.length) {
    queue.sort((a, b) => (dist.get(a) ?? Infinity) - (dist.get(b) ?? Infinity));
    const current = queue.shift()!;
    if (current === spot.accessNodeId) break;
    for (const { to, lengthM } of graph.get(current) ?? []) {
      const next = (dist.get(current) ?? Infinity) + lengthM;
      if (next < (dist.get(to) ?? Infinity)) {
        dist.set(to, next);
        prev.set(to, current);
        queue.push(to);
      }
    }
  }
  if (!dist.has(spot.accessNodeId)) return null;
  const path = [spot.accessNodeId];
  while (path[0] !== entrance.id) path.unshift(prev.get(path[0])!);
  return path;
}

/** Regras 1 e 2: código único por estacionamento e nenhuma vaga reservável isolada. */
export function validateData(data: HandyParkingData): string[] {
  const errors: string[] = [];
  const nodeIds = new Set(data.nodes.map((n) => n.id));
  for (const parkingLot of data.parkingLots) {
    const codes = new Set<string>();
    for (const spot of data.spots.filter((s) => s.parkingLotId === parkingLot.id)) {
      if (codes.has(spot.code)) errors.push(`${parkingLot.id}: código duplicado ${spot.code}`);
      codes.add(spot.code);
      if (!spot.reservable) continue;
      if (!nodeIds.has(spot.accessNodeId)) {
        errors.push(`${parkingLot.id}: vaga ${spot.code} sem nó de acesso válido`);
      } else {
        // Com várias entradas, a vaga precisa ser alcançável de todas:
        // a rota começa na entrada onde o QR for validado.
        const levelIds = new Set(data.levels.filter((l) => l.parkingLotId === parkingLot.id).map((l) => l.id));
        const entrances = data.nodes.filter((n) => n.type === 'entrance' && levelIds.has(n.levelId));
        if (!entrances.length) {
          errors.push(`${parkingLot.id}: sem entrada cadastrada`);
        }
        for (const entrance of entrances) {
          if (!findRoute(data, parkingLot.id, spot.id, entrance.id)) {
            errors.push(`${parkingLot.id}: vaga ${spot.code} isolada a partir da entrada ${entrance.id}`);
          }
        }
      }
    }
  }
  return errors;
}

/** Regra 3: duas reservas confirmadas não ocupam a mesma vaga em períodos sobrepostos. */
export function hasReservationConflict(existing: Reservation[], candidate: Reservation): boolean {
  return existing.some((r) =>
    r.spotId === candidate.spotId &&
    r.status === 'confirmed' &&
    candidate.status === 'confirmed' &&
    r.startsAt < candidate.endsAt &&
    candidate.startsAt < r.endsAt);
}

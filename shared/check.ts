// Prova da tarefa 0.2: rode com `node check.ts` (Node 22+ lê TypeScript direto).
import assert from 'node:assert';
import { seed } from './seed.ts';
import { findRoute, hasReservationConflict, validateData } from './validate.ts';

assert.equal(seed.parkingLots.length, 10, 'seed precisa de 10 estacionamentos');
assert.deepEqual(validateData(seed), [], 'nenhuma vaga duplicada ou isolada');

// Rota até uma vaga do 2º andar passa pela rotatória e pelas duas rampas.
const spot2ndFloor = seed.spots.find((s) => s.levelId === 'central-2')!;
const route = findRoute(seed, 'lot-central', spot2ndFloor.id, 'central-t-entrance');
assert.equal(route?.[0], 'central-t-entrance', 'rota começa na entrada do check-in (entryNodeId)');
assert.equal(findRoute(seed, 'lot-central', spot2ndFloor.id, 'entrada-inexistente'), null,
  'entrada fora do estacionamento não gera rota');
assert.ok(route, 'rota até o 2º andar existe');
for (const expected of ['central-t-roundabout', 'central-t-ramp-up', 'central-1-ramp-up']) {
  assert.ok(route.includes(expected), `rota passa por ${expected}`);
}

// Conflito de reserva na mesma vaga/período é barrado; período vizinho, não.
const base = {
  id: 'r1', spotId: spot2ndFloor.id, driverId: 'driver-1',
  startsAt: '2026-12-28T10:00:00-03:00', endsAt: '2026-12-28T12:00:00-03:00',
  status: 'confirmed' as const, qrCode: 'qr-1', priceCents: 2700, paymentStatus: 'paid' as const,
};
assert.equal(hasReservationConflict([base], { ...base, id: 'r2', startsAt: '2026-12-28T11:00:00-03:00' }), true);
assert.equal(hasReservationConflict([base], { ...base, id: 'r3', startsAt: '2026-12-28T12:00:00-03:00', endsAt: '2026-12-28T13:00:00-03:00' }), false);

console.log(
  `OK — ${seed.parkingLots.length} estacionamentos, ${seed.levels.length} níveis, ` +
  `${seed.spots.length} vagas, ${seed.nodes.length} nós, ${seed.edges.length} arestas.`,
);
console.log(`Rota até ${spot2ndFloor.code}: ${route.join(' → ')}`);

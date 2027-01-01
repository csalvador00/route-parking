// Seed da tarefa 0.2: 10 estacionamentos fictícios graváveis no banco.
// Não é mock: é dado de exemplo completo (níveis, vagas e grafo), pra testar
// busca, reserva e rota de ponta a ponta. Determinístico: sem Math.random.
import type {
  CirculationEdge, CirculationNode, Element, HandyParkingData,
  Level, ParkingLot, ParkingSpot, SpotType,
} from './model.ts';

const data: HandyParkingData = {
  parkingLots: [], levels: [], spots: [], elements: [], nodes: [], edges: [], reservations: [],
};

let edgeSeq = 0;
function edge(fromNodeId: string, toNodeId: string, lengthM: number, oneWay = false) {
  data.edges.push({ id: `edge-${++edgeSeq}`, fromNodeId, toNodeId, lengthM, oneWay });
}
function node(id: string, levelId: string, x: number, y: number, type: CirculationNode['type']) {
  data.nodes.push({ id, levelId, x, y, type });
  return id;
}

const everyDay = (opensAt: string, closesAt: string): ParkingLot['openingHours'] =>
  [0, 1, 2, 3, 4, 5, 6].map((weekday) => ({
    weekday: weekday as ParkingLot['openingHours'][number]['weekday'], opensAt, closesAt,
  }));

type LevelOptions = {
  spotsPerRow?: number;
  spotTypes?: SpotType[]; // cicla pelos tipos; padrão: só standard
  entrance?: boolean;     // cria nó de entrada ligado ao início da via
  roundabout?: boolean;   // rotatória entre a entrada e a via (sentido único)
  rampUpTo?: string;      // id do nível acima: cria nós de rampa ligados
};

/** Um nível simples: uma via central (spine) com fileiras de vagas dos dois lados. */
function addLevel(lot: ParkingLot, level: Level, opts: LevelOptions = {}) {
  data.levels.push(level);
  const perRow = opts.spotsPerRow ?? 6;
  const types = opts.spotTypes ?? ['standard'];
  const spineY = 10;

  // Via central: um nó por coluna de vagas, ligados em sequência.
  const spine: string[] = [];
  for (let i = 0; i < perRow; i++) {
    spine.push(node(`${level.id}-lane-${i}`, level.id, 5 + i * 3, spineY, 'intersection'));
    if (i > 0) edge(spine[i - 1], spine[i], 3);
  }
  data.elements.push({
    id: `${level.id}-lane`, levelId: level.id, type: 'lane',
    geometry: { from: { x: 5, y: spineY }, to: { x: 5 + (perRow - 1) * 3, y: spineY } },
    props: { direction: 'twoWay' },
  });

  if (opts.entrance) {
    const entrance = node(`${level.id}-entrance`, level.id, 0, spineY, 'entrance');
    data.elements.push({
      id: `${level.id}-entrance-el`, levelId: level.id, type: 'entrance',
      geometry: { x: 0, y: spineY }, props: {},
    });
    if (opts.roundabout) {
      const roundabout = node(`${level.id}-roundabout`, level.id, 2.5, spineY, 'roundabout');
      data.elements.push({
        id: `${level.id}-roundabout-el`, levelId: level.id, type: 'roundabout',
        geometry: { x: 2.5, y: spineY },
        props: { radiusM: 4, direction: 'counterclockwise', centralIsland: true },
      });
      edge(entrance, roundabout, 2.5, true);   // rotatória: sentido único
      edge(roundabout, spine[0], 2.5, true);
      edge(spine[0], roundabout, 2.5, true);  // volta também passa por ela
      edge(roundabout, entrance, 2.5, true);
    } else {
      edge(entrance, spine[0], 5);
    }
  }

  if (opts.rampUpTo) {
    const rampHere = node(`${level.id}-ramp-up`, level.id, 5 + perRow * 3, spineY, 'ramp');
    const rampAbove = node(`${opts.rampUpTo}-ramp-down`, opts.rampUpTo, 5 + perRow * 3, spineY, 'ramp');
    data.elements.push({
      id: `${level.id}-ramp-el`, levelId: level.id, type: 'ramp',
      geometry: { x: 5 + perRow * 3, y: spineY },
      props: { targetLevelId: opts.rampUpTo, direction: 'both' },
    });
    edge(spine[perRow - 1], rampHere, 3);
    edge(rampHere, rampAbove, 12); // comprimento da rampa entre andares
    // O nível de cima liga sua via ao nó da rampa quando for criado (ver abaixo).
    pendingRampLinks.push({ levelId: opts.rampUpTo, rampNodeId: rampAbove });
  }
  const pending = pendingRampLinks.find((p) => p.levelId === level.id);
  if (pending) edge(pending.rampNodeId, spine[perRow - 1], 3);

  // Vagas: fileira A (acima da via) e B (abaixo), código nasce do prefixo.
  let seq = 0;
  for (const [sector, y, rotationDegrees] of [['A', spineY + 4, 90], ['B', spineY - 4, 270]] as const) {
    for (let i = 0; i < perRow; i++) {
      seq++;
      const type = types[(seq - 1) % types.length];
      const code = `${level.codePrefix}-${sector}${String(i + 1).padStart(2, '0')}`;
      data.spots.push({
        id: `${level.id}-spot-${code}`, parkingLotId: lot.id, levelId: level.id,
        code, sector, type, reservable: true,
        position: { x: 5 + i * 3, y }, rotationDegrees,
        widthM: type === 'motorcycle' ? 1.2 : 2.5,
        lengthM: type === 'motorcycle' ? 2.2 : 5,
        accessNodeId: spine[i],
      });
    }
  }
}
const pendingRampLinks: { levelId: string; rampNodeId: string }[] = [];

function lot(partial: Omit<ParkingLot, 'ownerId' | 'ownerName' | 'cnpj' | 'status'>): ParkingLot {
  const parkingLot: ParkingLot = {
    ...partial, ownerId: 'owner-seed', ownerName: 'Proprietário Seed',
    cnpj: '11.222.333/0001-81', status: 'published',
  };
  data.parkingLots.push(parkingLot);
  return parkingLot;
}

// 1) O caso que prova grafo + rota: coberto, 3 níveis, rotatória e rampas.
const central = lot({
  id: 'lot-central', name: 'Estacionamento Central (seed)',
  address: { street: 'Av. Paulista', number: '1000', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP', zipCode: '01310-100', lat: -23.5614, lng: -46.6559 },
  openingHours: everyDay('06:00', '23:00'),
  pricing: { firstHourCents: 1800, additionalHourCents: 900, dailyRateCents: 6000 },
  amenities: { covered: true, open24Hours: false, ev: true, pcd: true },
});
addLevel(central,
  { id: 'central-t', parkingLotId: central.id, name: 'Térreo', order: 0, heightM: 3.2, codePrefix: 'T' },
  { entrance: true, roundabout: true, rampUpTo: 'central-1', spotTypes: ['standard', 'standard', 'pcd', 'standard', 'ev', 'standard'] });
addLevel(central,
  { id: 'central-1', parkingLotId: central.id, name: '1º andar', order: 1, heightM: 3, codePrefix: '1' },
  { rampUpTo: 'central-2', spotTypes: ['standard', 'standard', 'standard', 'ev'] });
addLevel(central,
  { id: 'central-2', parkingLotId: central.id, name: '2º andar', order: 2, heightM: 3, codePrefix: '2' },
  { spotTypes: ['standard', 'standard', 'pcd', 'standard', 'motorcycle'] });

// 2) Térreo aberto simples, só vagas comuns.
const aberto = lot({
  id: 'lot-aberto', name: 'Pátio Aberto (seed)',
  address: { street: 'Rua das Flores', number: '200', neighborhood: 'Centro', city: 'Campinas', state: 'SP', zipCode: '13010-000', lat: -22.9056, lng: -47.0608 },
  openingHours: everyDay('07:00', '22:00'),
  pricing: { firstHourCents: 1000, additionalHourCents: 500 },
  amenities: { covered: false, open24Hours: false, ev: false, pcd: false },
});
addLevel(aberto,
  { id: 'aberto-t', parkingLotId: aberto.id, name: 'Térreo', order: 0, heightM: 0, codePrefix: 'T' },
  { entrance: true, spotsPerRow: 8 });

// 3–10) Variações pra busca com filtros ter o que filtrar.
const variants: Array<[string, string, string, string, number, boolean, boolean, boolean, boolean]> = [
  // id, nome, bairro, cidade, 1ª hora (centavos), coberto, 24h, ev, pcd
  ['lot-24h', 'Garagem 24h (seed)', 'Sé', 'São Paulo', 1500, true, true, false, true],
  ['lot-shopping', 'Shopping Park (seed)', 'Pinheiros', 'São Paulo', 2000, true, false, true, true],
  ['lot-aeroporto', 'Aero Park (seed)', 'Cumbica', 'Guarulhos', 2500, false, true, true, true],
  ['lot-hospital', 'Vaga Saúde (seed)', 'Paraíso', 'São Paulo', 1600, true, true, false, true],
  ['lot-universidade', 'Campus Park (seed)', 'Butantã', 'São Paulo', 800, false, false, false, false],
  ['lot-praia', 'Beira Mar (seed)', 'Gonzaga', 'Santos', 1200, false, false, false, true],
  ['lot-centro-rj', 'Centro RJ Park (seed)', 'Centro', 'Rio de Janeiro', 1700, true, false, true, false],
  ['lot-motos', 'Moto Point (seed)', 'República', 'São Paulo', 600, true, false, false, false],
];
for (const [id, name, neighborhood, city, firstHourCents, covered, open24Hours, ev, pcd] of variants) {
  const parkingLot = lot({
    id, name,
    address: { street: 'Rua Seed', number: '1', neighborhood, city, state: city === 'Rio de Janeiro' ? 'RJ' : 'SP', zipCode: '01000-000', lat: -23.55, lng: -46.63 },
    openingHours: open24Hours ? everyDay('00:00', '23:59') : everyDay('08:00', '20:00'),
    pricing: { firstHourCents, additionalHourCents: Math.round(firstHourCents / 2), dailyRateCents: firstHourCents * 4 },
    amenities: { covered, open24Hours, ev, pcd },
  });
  addLevel(parkingLot,
    { id: `${id}-t`, parkingLotId: id, name: 'Térreo', order: 0, heightM: covered ? 3 : 0, codePrefix: 'T' },
    {
      entrance: true,
      spotTypes: id === 'lot-motos' ? ['motorcycle'] : ['standard', 'standard', ...(pcd ? ['pcd' as SpotType] : []), ...(ev ? ['ev' as SpotType] : [])],
    });
}

export const seed: HandyParkingData = data;

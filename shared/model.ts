// HandyParking — tarefa 0.2: modelo de dados (primeira versão, sem IA)
// Dado guardado é 2D em metros; editor 2.5D e vista 3D são projeções dele.

export type ParkingLot = {
  id: string;
  ownerId: string;
  ownerName: string; // nome do proprietário (formulário 1.1)
  cnpj: string;      // formatado: "11.222.333/0001-81"
  name: string;
  address: {
    street: string; number: string; neighborhood: string; city: string;
    state: string; zipCode: string;
    lat?: number; lng?: number; // opcionais no rascunho; obrigatórios pra publicar (2.5)
  };
  openingHours: { weekday: 0 | 1 | 2 | 3 | 4 | 5 | 6; opensAt: string; closesAt: string }[];
  pricing: { firstHourCents: number; additionalHourCents: number; dailyRateCents?: number };
  amenities: { covered: boolean; open24Hours: boolean; ev: boolean; pcd: boolean };
  status: 'draft' | 'published';
};

export type Level = {
  id: string;
  parkingLotId: string;
  name: string;
  order: number; // 0 = térreo, negativo = subsolo
  heightM: number;
  codePrefix: string; // definido pelo dono: 'T', '1', 'G1', 'SS'
  floorPlan?: {
    fileId: string; format: 'pdf' | 'png'; opacity: number;
    transform: { x: number; y: number; scale: number; rotationDegrees: number };
    metersPerPixel?: number;
  };
};

export type SpotType = 'standard' | 'pcd' | 'motorcycle' | 'ev';

export type ParkingSpot = {
  id: string;
  parkingLotId: string;
  levelId: string;
  code: string; // nasce do prefixo: "1-A03", "T-PCD01"
  sector: string;
  type: SpotType;
  reservable: boolean;
  position: { x: number; y: number }; // metros
  rotationDegrees: number;
  widthM: number;
  lengthM: number;
  accessNodeId: string;
};

export type Element = {
  id: string;
  levelId: string;
  type: 'wall' | 'column' | 'entrance' | 'exit' | 'lane' | 'openArea' | 'ramp' | 'roundabout';
  geometry: unknown;
  props: Record<string, unknown>;
  // roundabout: { radiusM, direction: 'counterclockwise'|'clockwise', centralIsland }
  // ramp: { targetLevelId, direction: 'up'|'down'|'both' }
  // lane: { direction: 'oneWay'|'twoWay' }
};

// Grafo de circulação: criado automaticamente pelas ferramentas do editor.
export type CirculationNode = {
  id: string;
  levelId: string;
  x: number;
  y: number;
  type: 'entrance' | 'exit' | 'intersection' | 'roundabout' | 'ramp' | 'spotAccess';
};

export type CirculationEdge = {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  lengthM: number;
  oneWay: boolean;
};

export type Reservation = {
  id: string;
  spotId: string;
  driverId: string;
  startsAt: string; // ISO 8601
  endsAt: string;
  status: 'confirmed' | 'cancelled' | 'checkedIn' | 'checkedOut' | 'noShow';
  qrCode: string;
  entryNodeId?: string; // entrance where the QR code was validated (check-in)
  priceCents: number; // congelado na confirmação, sempre em centavos
  paymentStatus: 'pending' | 'paid' | 'refunded'; // pagamento no momento da reserva
};

export type HandyParkingData = {
  parkingLots: ParkingLot[];
  levels: Level[];
  spots: ParkingSpot[];
  elements: Element[];
  nodes: CirculationNode[];
  edges: CirculationEdge[];
  reservations: Reservation[];
};

// Prova da tarefa 1.1: rode com `node check-parking-lot-form.ts` (Node 22+ lê TypeScript direto).
import assert from 'node:assert';
import {
  buildParkingLotDraft, formatCnpj, formatZipCode, isValidCnpj, publishErrors,
  validateParkingLotForm, type ParkingLotFormInput,
} from './parking-lot-form.ts';

const valid: ParkingLotFormInput = {
  name: '  Estacionamento Central  ',
  ownerName: '  Maria   Silva  ',
  cnpj: '11222333000181',
  address: {
    street: 'Av. Paulista', number: '1000', neighborhood: 'Bela Vista',
    city: 'São Paulo', state: 'sp', zipCode: '01310100', lat: -23.5614, lng: -46.6559,
  },
  openingHours: [
    { weekday: 5, opensAt: '06:00', closesAt: '02:00' }, // fecha depois da meia-noite
    { weekday: 1, opensAt: '06:00', closesAt: '23:00' },
  ],
  pricingReais: { firstHour: 15, additionalHour: 7.5, dailyRate: 60 },
  amenities: { covered: true, open24Hours: false, ev: true, pcd: true },
};

const ok = validateParkingLotForm(valid);
assert.equal(ok.valid, true, 'formulário válido passa');
assert.equal(ok.value.name, 'Estacionamento Central', 'nome sem espaços sobrando');
assert.equal(ok.value.ownerName, 'Maria Silva', 'nome do proprietário normalizado');
assert.equal(ok.value.cnpj, '11.222.333/0001-81', 'CNPJ guardado formatado');
assert.equal(formatCnpj('11222333'), '11.222.333', 'máscara de CNPJ enquanto digita');
assert.equal(formatZipCode('013101'), '01310-1', 'máscara de CEP enquanto digita');
assert.equal(isValidCnpj('11.222.333/0001-81'), true, 'CNPJ válido com máscara passa');
assert.equal(isValidCnpj('11.222.333/0001-82'), false, 'dígito verificador errado é barrado');
assert.equal(isValidCnpj('11.111.111/1111-11'), false, 'CNPJ repetido é barrado');
assert.equal(ok.value.address.zipCode, '01310-100', 'CEP formatado');
assert.equal(ok.value.address.state, 'SP', 'UF em maiúsculas');
assert.equal(ok.value.pricing.firstHourCents, 1500, 'reais viram centavos');
assert.deepEqual(ok.value.openingHours.map((d) => d.weekday), [1, 5], 'horários ordenados por dia');

// Cada erro é barrado com mensagem clara, no campo certo.
const invalid = validateParkingLotForm({
  ...valid,
  name: 'ab',
  ownerName: ' ',
  cnpj: '123',
  address: { ...valid.address, state: 'XX', zipCode: '123', lat: 999 },
  openingHours: [{ weekday: 1, opensAt: '08:00', closesAt: '08:00' }],
  pricingReais: { firstHour: 0, additionalHour: -1 },
});
assert.equal(invalid.valid, false, 'formulário inválido é barrado');
for (const field of ['name', 'ownerName', 'cnpj', 'address.state', 'address.zipCode', 'address.lat', 'openingHours', 'pricing.firstHour', 'pricing.additionalHour']) {
  assert.ok(invalid.errors[field], `erro apontado em ${field}`);
}

// 24h dispensa a grade de horários.
const alwaysOpen = validateParkingLotForm({
  ...valid, openingHours: [], amenities: { ...valid.amenities, open24Hours: true },
});
assert.equal(alwaysOpen.valid, true, '24h sem grade de horários passa');
assert.deepEqual(alwaysOpen.value.openingHours, [], '24h guarda grade vazia');

// O formulário nunca publica: nasce rascunho, revisão é outra tarefa (2.5).
const { draft, errors } = buildParkingLotDraft(valid, 'lot-1', 'owner-1');
assert.deepEqual(errors, {}, 'sem erros no rascunho');
assert.equal(draft?.status, 'draft', 'nasce como rascunho, nunca publicado');
assert.equal(buildParkingLotDraft({ ...valid, name: '' }, 'lot-2', 'owner-1').draft, undefined, 'inválido não vira rascunho');

// Coordenadas opcionais no rascunho, obrigatórias só pra publicar (2.5).
const noCoords: ParkingLotFormInput = {
  ...valid,
  address: { ...valid.address, lat: undefined, lng: undefined },
};
const draftNoCoords = buildParkingLotDraft(noCoords, 'lot-3', 'owner-1');
assert.ok(draftNoCoords.draft, 'rascunho sem coordenadas passa');
assert.equal(draftNoCoords.draft?.address.lat, undefined, 'rascunho guarda sem lat/lng');
assert.ok(publishErrors(draftNoCoords.draft!)['address.lat'], 'publicar sem latitude é barrado');
assert.ok(publishErrors(draftNoCoords.draft!)['address.lng'], 'publicar sem longitude é barrado');
assert.deepEqual(publishErrors(draft!), {}, 'com coordenadas, pode publicar');
const onlyLat = validateParkingLotForm({
  ...valid, address: { ...valid.address, lng: undefined },
});
assert.equal(onlyLat.valid, false, 'só latitude, sem longitude, é barrado');
assert.ok(onlyLat.errors['address.lng'], 'erro aponta a longitude que falta');

console.log('OK — válido passa normalizado, inválido é barrado campo a campo, 24h dispensa grade, lat/lng opcionais no rascunho e obrigatórios pra publicar, e nada nasce publicado.');

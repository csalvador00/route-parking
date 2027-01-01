// HandyParking — tarefa 1.1: formulário de dados do estacionamento.
// A MESMA validação roda no front-end (feedback imediato) e no back-end
// (barreira de verdade): um arquivo só, sem regra duplicada divergindo.
// Nomes de propriedades/tipos em inglês, mensagens para o dono em português.
// Preço entra em reais no formulário e sai em centavos, como manda o modelo 0.2.

import type { ParkingLot } from './model.ts';

export type ParkingLotFormInput = {
  name: string;
  ownerName: string;
  cnpj: string;
  address: {
    street: string; number: string; neighborhood: string; city: string;
    state: string; zipCode: string; lat?: number; lng?: number;
  };
  openingHours: { weekday: number; opensAt: string; closesAt: string }[];
  pricingReais: { firstHour: number; additionalHour: number; dailyRate?: number };
  amenities: { covered: boolean; open24Hours: boolean; ev: boolean; pcd: boolean };
};

export type FormErrors = Record<string, string>;

export type FormResult =
  | { valid: true; errors: {}; value: Omit<ParkingLot, 'id' | 'ownerId' | 'status'> }
  | { valid: false; errors: FormErrors; value?: undefined };

const STATES = new Set([
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
]);

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const toCents = (reais: number) => Math.round(reais * 100);
const onlyDigits = (value: string) => value.replace(/\D/g, '');

// Máscaras para o front-end aplicar enquanto o dono digita (layout é dele;
// a regra de formatação fica aqui, junto da validação).
export function formatZipCode(value: string): string {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function formatCnpj(value: string): string {
  const digits = onlyDigits(value).slice(0, 14);
  const parts = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 8), digits.slice(8, 12), digits.slice(12, 14)];
  let masked = parts[0];
  if (parts[1]) masked += `.${parts[1]}`;
  if (parts[2]) masked += `.${parts[2]}`;
  if (parts[3]) masked += `/${parts[3]}`;
  if (parts[4]) masked += `-${parts[4]}`;
  return masked;
}

// CNPJ válido: 14 dígitos, nem todos iguais, dígitos verificadores conferem.
export function isValidCnpj(value: string): boolean {
  const digits = onlyDigits(value);
  if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false;
  const checkDigit = (length: number) => {
    let sum = 0;
    for (let i = 0; i < length; i++) {
      sum += Number(digits[i]) * (length + 1 - i > 9 ? length - 7 - i : length + 1 - i);
    }
    const rest = sum % 11;
    return rest < 2 ? 0 : 11 - rest;
  };
  return checkDigit(12) === Number(digits[12]) && checkDigit(13) === Number(digits[13]);
}

export function validateParkingLotForm(input: ParkingLotFormInput): FormResult {
  const errors: FormErrors = {};
  const name = input.name.trim();
  if (name.length < 3) errors.name = 'Dê um nome com pelo menos 3 letras.';

  const ownerName = input.ownerName.trim().replace(/\s+/g, ' ');
  if (ownerName.length < 3) errors.ownerName = 'Informe o nome do proprietário.';
  if (!isValidCnpj(input.cnpj)) errors.cnpj = 'CNPJ inválido.';

  const a = input.address;
  if (!a.street.trim()) errors['address.street'] = 'Informe a rua.';
  if (!a.number.trim()) errors['address.number'] = 'Informe o número (ou "s/n").';
  if (!a.neighborhood.trim()) errors['address.neighborhood'] = 'Informe o bairro.';
  if (!a.city.trim()) errors['address.city'] = 'Informe a cidade.';
  if (!STATES.has(a.state.trim().toUpperCase())) errors['address.state'] = 'UF inválida.';
  const zipDigits = a.zipCode.replace(/\D/g, '');
  if (zipDigits.length !== 8) errors['address.zipCode'] = 'CEP precisa de 8 dígitos.';
  // Coordenadas são opcionais no rascunho (decisão de 29/12/2026): o layout
  // não precisa de mapa agora. Se vierem, vêm as duas e dentro dos limites;
  // a obrigatoriedade é só na publicação (tarefa 2.5, ver publishErrors).
  if ((a.lat === undefined) !== (a.lng === undefined)) {
    errors[a.lat === undefined ? 'address.lat' : 'address.lng'] =
      'Informe latitude e longitude juntas, ou nenhuma das duas.';
  }
  if (a.lat !== undefined && (!Number.isFinite(a.lat) || a.lat < -90 || a.lat > 90)) {
    errors['address.lat'] = 'Latitude inválida.';
  }
  if (a.lng !== undefined && (!Number.isFinite(a.lng) || a.lng < -180 || a.lng > 180)) {
    errors['address.lng'] = 'Longitude inválida.';
  }

  // 24h dispensa a grade de horários; sem 24h, pelo menos um dia aberto.
  // Fechar depois da meia-noite é válido (closesAt menor que opensAt).
  if (!input.amenities.open24Hours) {
    if (input.openingHours.length === 0) {
      errors.openingHours = 'Informe ao menos um dia de funcionamento, ou marque 24h.';
    }
    const seen = new Set<number>();
    for (const day of input.openingHours) {
      if (!Number.isInteger(day.weekday) || day.weekday < 0 || day.weekday > 6) {
        errors.openingHours = 'Dia da semana inválido.';
      } else if (seen.has(day.weekday)) {
        errors.openingHours = 'Dia da semana repetido na grade de horários.';
      }
      seen.add(day.weekday);
      if (!TIME.test(day.opensAt) || !TIME.test(day.closesAt)) {
        errors.openingHours = 'Horário precisa estar no formato HH:MM.';
      } else if (day.opensAt === day.closesAt) {
        errors.openingHours = 'Abertura e fechamento não podem ser iguais (ou marque 24h).';
      }
    }
  }

  const p = input.pricingReais;
  if (!Number.isFinite(p.firstHour) || p.firstHour <= 0) {
    errors['pricing.firstHour'] = 'Preço da primeira hora precisa ser maior que zero.';
  }
  if (!Number.isFinite(p.additionalHour) || p.additionalHour < 0) {
    errors['pricing.additionalHour'] = 'Preço da hora adicional não pode ser negativo.';
  }
  if (p.dailyRate !== undefined && (!Number.isFinite(p.dailyRate) || p.dailyRate <= 0)) {
    errors['pricing.dailyRate'] = 'Diária, quando informada, precisa ser maior que zero.';
  }

  if (Object.keys(errors).length > 0) return { valid: false, errors };

  return {
    valid: true,
    errors: {},
    value: {
      name,
      ownerName,
      cnpj: formatCnpj(input.cnpj),
      address: {
        street: a.street.trim(), number: a.number.trim(),
        neighborhood: a.neighborhood.trim(), city: a.city.trim(),
        state: a.state.trim().toUpperCase(),
        zipCode: formatZipCode(zipDigits),
        ...(a.lat !== undefined && a.lng !== undefined ? { lat: a.lat, lng: a.lng } : {}),
      },
      openingHours: input.amenities.open24Hours
        ? []
        : [...input.openingHours]
            .sort((x, y) => x.weekday - y.weekday)
            .map((d) => ({ weekday: d.weekday as 0 | 1 | 2 | 3 | 4 | 5 | 6, opensAt: d.opensAt, closesAt: d.closesAt })),
      pricing: {
        firstHourCents: toCents(p.firstHour),
        additionalHourCents: toCents(p.additionalHour),
        ...(p.dailyRate !== undefined ? { dailyRateCents: toCents(p.dailyRate) } : {}),
      },
      amenities: { ...input.amenities },
    },
  };
}

// O formulário nunca publica: o resultado válido nasce como rascunho e só
// vira 'published' depois da revisão do dono (tarefa 2.5).
export function buildParkingLotDraft(
  input: ParkingLotFormInput, id: string, ownerId: string,
): { draft?: ParkingLot; errors: FormErrors } {
  const result = validateParkingLotForm(input);
  if (!result.valid) return { errors: result.errors };
  return { draft: { id, ownerId, status: 'draft', ...result.value }, errors: {} };
}

// Barreira da publicação (tarefa 2.5): rascunho sem coordenadas não publica.
// A revisão completa (níveis, vagas) entra na 2.5; aqui fica a regra de lat/lng.
export function publishErrors(lot: ParkingLot): FormErrors {
  const errors: FormErrors = {};
  if (lot.address.lat === undefined) errors['address.lat'] = 'Latitude é obrigatória para publicar.';
  if (lot.address.lng === undefined) errors['address.lng'] = 'Longitude é obrigatória para publicar.';
  return errors;
}

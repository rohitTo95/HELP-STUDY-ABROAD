export interface User {
  id: number | null;
  firstName: string | null;
  lastName: string | null;
  maidenName?: string | null;
  age?: number | null;
  gender: string | null;
  email: string | null;
  phone?: string | null;
  username: string | null;
  password?: string | null;
  birthDate?: string | null;
  image: string | null;
  bloodGroup?: string | null;
  height?: number | null;
  weight?: number | null;
  eyeColor?: string | null;
  hair?: {
    color: string | null;
    type: string | null;
  } | null;
  ip?: string | null;
  address?: {
    address: string | null;
    city: string | null;
    state: string | null;
    stateCode: string | null;
    postalCode: string | null;
    coordinates: {
      lat: number | null;
      lng: number | null;
    } | null;
    country: string | null;
  } | null;
  macAddress?: string | null;
  university?: string | null;
  bank?: {
    cardExpire: string | null;
    cardNumber: string | null;
    cardType: string | null;
    currency: string | null;
    iban: string | null;
  } | null;
  company?: {
    department: string | null;
    name: string | null;
    title: string | null;
    address: {
      address: string | null;
      city: string | null;
      state: string | null;
      stateCode: string | null;
      postalCode: string | null;
      coordinates: {
        lat: number | null;
        lng: number | null;
      } | null;
      country: string | null;
    } | null;
  } | null;
  ein?: string | null;
  ssn?: string | null;
  userAgent?: string | null;
  crypto?: {
    coin: string | null;
    wallet: string | null;
    network: string | null;
  } | null;
  role?: "admin" | "moderator" | "user" | null;
  accessToken?: string | null;
}
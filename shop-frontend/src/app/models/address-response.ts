
export interface AddressResponse {
  id: number;
  userId: number;
  city: string;
  street: string;
  buildingNumber: string | null;
  apartmentNumber: string | null;
}

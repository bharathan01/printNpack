export interface Address {
  id: number;
  name: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface AddressFormData extends Omit<Address, "id"> {
  id?: number;
}

export interface CheckoutProduct {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  unit: string;
}

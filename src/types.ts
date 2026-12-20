export interface ImageCropConfig {
  mode?: 'cover' | 'top-slice';
  scale?: number;
  objectPosition?: string;
  offsetY?: string;
  offsetX?: string;
  bgClass?: string;
}

export interface ServiceItem {
  id: number;
  name: string;
  category: string;
  duration: string | null;
  price: number;
  originalPrice: number | null;
  isPromo: boolean;
  image?: string;
  imageCrop?: ImageCropConfig;
  description: string;
}

export interface CartItem {
  service: ServiceItem;
  quantity: number;
}

export interface AdminContact {
  id: string;
  label: string;
  displayNumber: string;
  number: string;
}

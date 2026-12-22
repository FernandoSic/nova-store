import { Product } from './product.model';

/** Producto mínimo para las pruebas; cada prueba cambia solo lo que le importa. */
export function sampleProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 5,
    title: 'iPhone 13 Pro',
    description: 'A smartphone.',
    category: 'smartphones',
    price: 1099.99,
    rating: 4.5,
    stock: 10,
    availabilityStatus: 'In Stock',
    reviews: [],
    thumbnail: 'https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/thumbnail.webp',
    images: ['https://cdn.dummyjson.com/product-images/smartphones/iphone-13-pro/1.webp'],
    ...overrides,
  };
}

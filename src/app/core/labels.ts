import { Product } from './product.model';

const CATEGORIES: Record<string, string> = {
  beauty: 'Belleza',
  fragrances: 'Fragancias',
  furniture: 'Muebles',
  groceries: 'Supermercado',
  'home-decoration': 'Decoración',
  'kitchen-accessories': 'Cocina',
  laptops: 'Laptops',
  'mens-shirts': 'Camisas de hombre',
  'mens-shoes': 'Zapatos de hombre',
  'mens-watches': 'Relojes de hombre',
  'mobile-accessories': 'Accesorios para celular',
  motorcycle: 'Motocicletas',
  'skin-care': 'Cuidado de la piel',
  smartphones: 'Celulares',
  'sports-accessories': 'Deportes',
  sunglasses: 'Lentes de sol',
  tablets: 'Tablets',
  tops: 'Blusas',
  vehicle: 'Vehículos',
  'womens-bags': 'Bolsos',
  'womens-dresses': 'Vestidos',
  'womens-jewellery': 'Joyería',
  'womens-shoes': 'Zapatos de mujer',
  'womens-watches': 'Relojes de mujer',
};

// Una categoría nueva de la API se muestra tal cual en vez de quedar vacía
export function categoryLabel(slug: string): string {
  return CATEGORIES[slug] ?? slug;
}

export function availabilityLabel(p: Product): { text: string; level: 'in' | 'low' | 'out' } {
  switch (p.availabilityStatus) {
    case 'In Stock':
      return { text: 'En stock', level: 'in' };
    case 'Low Stock':
      return { text: `Quedan ${p.stock} unidades`, level: 'low' };
    case 'Out of Stock':
      return { text: 'Agotado', level: 'out' };
  }
}

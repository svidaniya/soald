
import type { Marketplace, MarketplaceProductSnapshot } from '@/types';
import { GetMarketPlaceByURL } from '../../marketplace';


const marketplaceSnapshots: Record<Marketplace, MarketplaceProductSnapshot> = {
  Amazon: {
    name: 'Apple iPhone 15 128GB Preto',
    marketplace: "Amazon",
    image:
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
    price: 4199,
    rating: 4.8,
    reviewCount: 2384,
    purchaseCount: 913,
    stockQuantity: 42,
  },
  Shopee: {
    name: 'Echo Dot 5a Geracao com Alexa',
    marketplace: "Shopee",
    image:
      'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=600&q=80',
    price: 279,
    rating: 4.7,
    reviewCount: 8190,
    purchaseCount: 3200,
    stockQuantity: 156,
  },
  'Mercado Livre': {
    name: 'SSD Kingston NV2 1TB NVMe M.2',
    marketplace: "Mercado Livre",
    image:
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80',
    price: 329.9,
    rating: 4.9,
    reviewCount: 1468,
    purchaseCount: 742,
    stockQuantity: 88,
  },
  AliExpress: {
    name: 'Fone Bluetooth Redmi Buds 5 Pro',
    marketplace: "AliExpress",
    image:
      'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80',
    price: 269.9,
    rating: 4.6,
    reviewCount: 5421,
    purchaseCount: 2100,
    stockQuantity: 317,
  },
  Kabum: {
    name: 'Placa de Video RTX 4060 Ventus 2X 8GB',
    marketplace: "Kabum",
    image:
      'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=600&q=80',
    price: 1899.9,
    rating: 4.8,
    reviewCount: 682,
    purchaseCount: 318,
    stockQuantity: 23,
  },
  Magalu: {
    name: 'Monitor LG UltraGear 27 144Hz',
    marketplace: "Magalu",
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    price: 1199.99,
    rating: 4.7,
    reviewCount: 971,
    purchaseCount: 441,
    stockQuantity: 64,
  },
  Pichau: {
    name: 'Monitor LG UltraGear 27 144Hz',
    marketplace: "Pichau",
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    price: 1199.99,
    rating: 4.7,
    reviewCount: 971,
    purchaseCount: 441,
    stockQuantity: 64,
  },
  

};

export async function GetMarkplaceProductSnapshot(
  url: string
): Promise<MarketplaceProductSnapshot> {
  await new Promise((resolve) => window.setTimeout(resolve, 10));
    let _marketplace = await GetMarketPlaceByURL(url)
    if(!_marketplace){
        _marketplace = "Amazon"
    }
    const snapshot = marketplaceSnapshots[_marketplace];
    
    const urlSeed = url.length % 7;

    return {
        ...snapshot,
        price: Number((snapshot.price || 0 - urlSeed * 8.5).toFixed(2)),
        stockQuantity: Math.max(snapshot.stockQuantity || 0 - urlSeed, 0) || 0,
    };
}

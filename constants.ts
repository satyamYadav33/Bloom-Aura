
import { Product, Category } from './types';

export const CATEGORIES: Category[] = ['Indoor', 'Outdoor', 'Bouquets', 'Succulents', 'Gifts'];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fiddle Leaf Fig',
    category: 'Indoor',
    price: 45.00,
    description: 'The Fiddle Leaf Fig is a popular indoor plant known for its large, waxy, fiddle-shaped leaves.',
    image: 'https://images.unsplash.com/photo-1542608006-258686e09886?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Once a week', light: 'Bright indirect', humidity: 'Moderate' },
    isBestseller: true,
    rating: 4.8
  },
  {
    id: '2',
    name: 'Monstera Deliciosa',
    category: 'Indoor',
    price: 38.00,
    description: 'The Swiss Cheese Plant is famous for its natural leaf-holes and tropical aesthetic.',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Every 1-2 weeks', light: 'Medium to bright', humidity: 'High' },
    isBestseller: true,
    rating: 4.9
  },
  {
    id: '3',
    name: 'Spring Rose Bouquet',
    category: 'Bouquets',
    price: 55.00,
    description: 'A delicate arrangement of fresh pink and cream roses, hand-picked for your loved ones.',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Daily fresh water', light: 'Avoid direct sun', humidity: 'Cool environment' },
    rating: 4.7
  },
  {
    id: '4',
    name: 'Blue Echeveria',
    category: 'Succulents',
    price: 12.00,
    description: 'A stunning desert rose-shaped succulent with bluish-silver leaves.',
    image: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Once a month', light: 'Full sun', humidity: 'Low' },
    isBestseller: true,
    rating: 4.6
  },
  {
    id: '5',
    name: 'Olive Tree',
    category: 'Outdoor',
    price: 85.00,
    description: 'Bring a piece of the Mediterranean to your garden with this hardy, silver-leaved tree.',
    image: 'https://images.unsplash.com/photo-1550948390-6eb7fa773072?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Moderate', light: 'Direct sun', humidity: 'Dry to moderate' },
    rating: 4.9
  },
  {
    id: '6',
    name: 'Snake Plant Laurentii',
    category: 'Indoor',
    price: 25.00,
    description: 'Virtually indestructible, the snake plant is an excellent air purifier for any home.',
    image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bf6?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Every 2-3 weeks', light: 'Any level', humidity: 'Any level' },
    rating: 4.5
  },
  {
    id: '7',
    name: 'Peace Lily',
    category: 'Indoor',
    price: 32.00,
    description: 'Elegant white blooms and dark green foliage. Perfect for expressing sympathy or peace.',
    image: 'https://images.unsplash.com/photo-1599591037488-826d13db1990?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Weekly', light: 'Low to medium', humidity: 'High' },
    rating: 4.7
  },
  {
    id: '8',
    name: 'Lavender Pot',
    category: 'Gifts',
    price: 28.00,
    description: 'Fragrant and beautiful, this lavender pot is a gift that keeps on giving.',
    image: 'https://images.unsplash.com/photo-1595908129746-57ca1a63dd4d?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Sparse', light: 'Bright direct', humidity: 'Low' },
    rating: 4.8
  },
  {
    id: '9',
    name: 'Wild Flower Box',
    category: 'Bouquets',
    price: 48.00,
    description: 'A rustic collection of seasonal wildflowers in a reusable wooden box.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Daily', light: 'Indirect', humidity: 'Cool' },
    rating: 4.6
  },
  {
    id: '10',
    name: 'Jade Plant',
    category: 'Succulents',
    price: 18.00,
    description: 'Also known as the Money Tree, this succulent is a symbol of good luck and prosperity.',
    image: 'https://images.unsplash.com/photo-1612470650942-019623e1762c?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Every 2 weeks', light: 'Bright light', humidity: 'Low' },
    rating: 4.7
  },
  {
    id: '11',
    name: 'Boston Fern',
    category: 'Indoor',
    price: 22.00,
    description: 'Lush, feathery fronds that love moisture. Excellent for hanging baskets.',
    image: 'https://images.unsplash.com/photo-1534127393041-118855422894?q=80&w=800&auto=format&fit=crop',
    care: { water: 'High moisture', light: 'Shade to partial sun', humidity: 'Very high' },
    rating: 4.4
  },
  {
    id: '12',
    name: 'Zamioculcas Zamiifolia',
    category: 'Indoor',
    price: 29.00,
    description: 'The ZZ plant is the ultimate low-light survivor with glossy green leaves.',
    image: 'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Every 3 weeks', light: 'Low light', humidity: 'Low' },
    rating: 4.9
  },
  {
    id: '13',
    name: 'Japanese Maple',
    category: 'Outdoor',
    price: 120.00,
    description: 'A graceful deciduous tree known for its striking red-to-purple foliage.',
    image: 'https://images.unsplash.com/photo-1603436326446-74e2d65f3168?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Regularly', light: 'Partial shade', humidity: 'Moderate' },
    rating: 5.0
  },
  {
    id: '14',
    name: 'Aloe Vera',
    category: 'Gifts',
    price: 15.00,
    description: 'Healing and beautiful, this aloe vera plant is a practical and thoughtful gift.',
    image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Rarely', light: 'Bright direct', humidity: 'Dry' },
    rating: 4.6
  },
  {
    id: '15',
    name: 'Desert Cactus Garden',
    category: 'Succulents',
    price: 45.00,
    description: 'A miniature desert landscape in a ceramic bowl featuring various cacti species.',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?q=80&w=800&auto=format&fit=crop',
    care: { water: 'Monthly', light: 'Very bright', humidity: 'Low' },
    rating: 4.8
  }
];

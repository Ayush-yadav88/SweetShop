import { Sweet } from '@/types/sweet';

export const mockSweets: Sweet[] = [
  {
    id: '1',
    name: 'Rose Macarons',
    category: 'Macarons',
    price: 24.99,
    stock: 45,
    description: 'Delicate French macarons with rose buttercream',
  },
  {
    id: '2',
    name: 'Salted Caramel Truffles',
    category: 'Chocolates',
    price: 18.99,
    stock: 8,
    description: 'Rich dark chocolate with salted caramel center',
  },
  {
    id: '3',
    name: 'Lavender Honey Cake',
    category: 'Cakes',
    price: 42.00,
    stock: 12,
    description: 'Three-layer cake with lavender honey frosting',
  },
  {
    id: '4',
    name: 'Vanilla Bean Cupcakes',
    category: 'Cupcakes',
    price: 4.50,
    stock: 0,
    description: 'Classic vanilla cupcakes with buttercream',
  },
  {
    id: '5',
    name: 'Pistachio Baklava',
    category: 'Pastries',
    price: 15.99,
    stock: 25,
    description: 'Layers of phyllo with pistachio and honey',
  },
  {
    id: '6',
    name: 'Strawberry Cheesecake',
    category: 'Cakes',
    price: 38.00,
    stock: 6,
    description: 'New York style with fresh strawberry topping',
  },
  {
    id: '7',
    name: 'Dark Chocolate Bonbons',
    category: 'Chocolates',
    price: 22.50,
    stock: 30,
    description: 'Assorted premium dark chocolate bonbons',
  },
  {
    id: '8',
    name: 'Lemon Tart',
    category: 'Pastries',
    price: 28.00,
    stock: 15,
    description: 'Buttery crust with silky lemon curd',
  },
];

export const categories = ['All', 'Macarons', 'Chocolates', 'Cakes', 'Cupcakes', 'Pastries'];

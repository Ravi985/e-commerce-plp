export const mockProducts = [
  {
    id: 1,
    title: 'Test Product 1',
    description: 'Description 1',
    image: 'https://example.com/image1.jpg',
    price: 29.99,
  },
  {
    id: 2,
    title: 'Test Product 2',
    description: 'Description 2',
    image: 'https://example.com/image2.jpg',
    price: 49.99,
  },
];

export const mockCartItems = [
  { product: mockProducts[0], quantity: 2 },
  { product: mockProducts[1], quantity: 1 },
];
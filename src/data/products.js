// Product catalogue (static for now – later this will come from the backend).
// pet: 'dog' | 'cat'   type: 'dry' | 'wet' | 'treats' | 'young'
// colors: gradient used behind the product emoji until you add real photos.

export const productTypes = [
  { id: 'all', label: 'All' },
  { id: 'dry', label: 'Dry food' },
  { id: 'wet', label: 'Wet food' },
  { id: 'treats', label: 'Treats' },
  { id: 'young', label: 'Puppy & kitten' },
]

const DOG = ['#ffd2a1', '#ff9a56']
const CAT = ['#ffd6e0', '#ff9db5']

export const products = [
  { id: 'dog-chicken-crunch', pet: 'dog', type: 'dry', name: 'Chicken & Rice Crunch', size: '3 kg bag', price: 389, rating: 4.8, emoji: '🍗', colors: DOG, badge: 'Best seller', featured: true, description: 'Complete daily kibble with real chicken for adult dogs.' },
  { id: 'dog-large-breed', pet: 'dog', type: 'dry', name: 'Large Breed Power Mix', size: '7 kg bag', price: 819, oldPrice: 899, rating: 4.7, emoji: '🥩', colors: DOG, description: 'Joint-friendly formula built for big, active dogs.' },
  { id: 'dog-beef-chunks', pet: 'dog', type: 'wet', name: 'Juicy Beef Chunks', size: '12 × 150 g pouches', price: 249, rating: 4.6, emoji: '🍖', colors: DOG, featured: true, description: 'Tender beef in gravy – perfect as a topper or a full meal.' },
  { id: 'dog-lamb-stew', pet: 'dog', type: 'wet', name: 'Lamb & Veggie Stew', size: '6 × 400 g cans', price: 279, rating: 4.5, emoji: '🥕', colors: DOG, description: 'Gentle on sensitive tummies, packed with vegetables.' },
  { id: 'dog-dental-sticks', pet: 'dog', type: 'treats', name: 'Dental Chew Sticks', size: '14 sticks', price: 129, rating: 4.4, emoji: '🦴', colors: DOG, badge: 'New', description: 'Helps keep teeth clean and breath fresh.' },
  { id: 'dog-pb-biscuits', pet: 'dog', type: 'treats', name: 'Peanut Butter Biscuits', size: '400 g box', price: 99, rating: 4.9, emoji: '🍪', colors: DOG, description: 'Crunchy training rewards dogs go crazy for.' },
  { id: 'dog-puppy-formula', pet: 'dog', type: 'young', name: 'Puppy Growth Formula', size: '2 kg bag', price: 349, rating: 4.8, emoji: '🐶', colors: DOG, description: 'DHA-rich recipe for healthy growth and a strong start.' },
  { id: 'cat-salmon-crunch', pet: 'cat', type: 'dry', name: 'Salmon Crunch', size: '2 kg bag', price: 329, rating: 4.8, emoji: '🐟', colors: CAT, badge: 'Best seller', featured: true, description: 'Omega-rich kibble for a shiny coat and happy tummy.' },
  { id: 'cat-indoor-balance', pet: 'cat', type: 'dry', name: 'Indoor Cat Balance', size: '4 kg bag', price: 559, oldPrice: 610, rating: 4.6, emoji: '🏠', colors: CAT, description: 'Hairball control and weight care for indoor cats.' },
  { id: 'cat-tuna-pouches', pet: 'cat', type: 'wet', name: 'Tuna Delight Pouches', size: '12 × 85 g pouches', price: 189, rating: 4.9, emoji: '🐠', colors: CAT, featured: true, description: 'Flaked tuna in jelly. Most cats can’t say no.' },
  { id: 'cat-chicken-pate', pet: 'cat', type: 'wet', name: 'Chicken Pâté', size: '6 × 200 g trays', price: 169, rating: 4.5, emoji: '🍽️', colors: CAT, description: 'Silky smooth pâté, easy to eat and easy to digest.' },
  { id: 'cat-creamy-treats', pet: 'cat', type: 'treats', name: 'Creamy Lickable Treats', size: '12 sticks', price: 119, rating: 4.8, emoji: '🥛', colors: CAT, badge: 'New', description: 'A creamy snack for bonding time and tablet hiding.' },
  { id: 'cat-tuna-bites', pet: 'cat', type: 'treats', name: 'Crunchy Tuna Bites', size: '60 g tub', price: 59, rating: 4.3, emoji: '🍤', colors: CAT, description: 'Tiny crunchy bites – great for training and play.' },
  { id: 'cat-kitten-formula', pet: 'cat', type: 'young', name: 'Kitten Starter Formula', size: '2 kg bag', price: 369, rating: 4.7, emoji: '🐱', colors: CAT, description: 'High-protein kibble sized for tiny kittens.' },
]

export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

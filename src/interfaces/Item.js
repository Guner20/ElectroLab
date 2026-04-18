/**
 * Creates a new Item object for the lab inventory.
 * @param {object} params
 * @param {string} params.name - Product name
 * @param {string} params.category - Category (e.g. Sensor, Microcontroller)
 * @param {number} params.quantity - Item count
 * @param {string} [params.description] - Optional description
 * @param {string[]} [params.tags] - Optional tags
 * @param {string} [params.image] - Optional base64 image data URL
 * @param {number} [params.price] - Optional price
 * @returns {object} Item with unique id
 */
export function createItem({ name, category, quantity, description = '', tags = [], image = '', price = 0 }) {
  return {
    id: crypto.randomUUID(),
    name,
    category,
    quantity: Number(quantity),
    price: Number(price),
    description,
    tags,
    image,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Predefined categories used across the application.
 */
export const CATEGORIES = [
  'Microcontroller',
  'Sensor',
  'Motor & Driver',
  'Display',
  'Communication Module',
  'Power Supply',
  'Cable & Connector',
  'Passive Component',
  'Other',
];

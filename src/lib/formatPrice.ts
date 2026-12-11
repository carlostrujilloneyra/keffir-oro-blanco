/* Precio en soles: `S/ 12.50`. */
export const formatPrice = (price: number): string => `S/ ${price.toFixed(2)}`;

/* Precio de un grupo de tallas o productos: `Desde S/ 12.50`. */
export const formatFromPrice = (price: number): string => `Desde ${formatPrice(price)}`;

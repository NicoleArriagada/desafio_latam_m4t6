
/*const formatPrice = (price) => {
  return price.toLocaleString('es-CL');
};

export default formatPrice;*/

// src/helpers/formatPrice.js

export const formatPrice = (price) => {
  // Se asegura de que el precio sea un número antes de formatearlo
  if (typeof price !== 'number') {
    return '$0'; // Retorna un valor por defecto si no es un número
  }
  
  // Formatea el número como moneda para pesos chilenos (ej: $5.950)
  return price.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });
};

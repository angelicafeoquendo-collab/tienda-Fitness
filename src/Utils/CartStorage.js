let carritoGuardado = [];

export const guardarCarrito = async (carrito) => {
  try {
    carritoGuardado = [...carrito];
  } catch (error) {
    console.log(error);
  }
};

export const obtenerCarrito = async () => {
  try {
    return [...carritoGuardado];
  } catch (error) {
    console.log(error);
    return [];
  }
};

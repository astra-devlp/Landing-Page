import { Ficha } from './diagnostico.models';

/** An example sheet for tests and screenshots: a made-up business, never a real lead. */
export const FICHA_DE_EJEMPLO: Ficha = {
  negocio: {
    nombre: 'Ferretería El Tornillo',
    articulo: 'la ferretería',
    tipo: 'Ferretería',
    municipio: 'Envigado',
    departamento: 'Antioquia',
  },
  origen: 'Encontramos su negocio en Google Maps buscando ferreterías en Envigado',
  estado_web: 'tiene página web propia',
  hallazgos: [
    {
      titulo: 'Web no adaptada a celular',
      costo:
        'Cada vez más clientes lo buscan desde el celular: si la página se ve cortada, se van.',
    },
    {
      titulo: 'No vende en línea',
      costo:
        'Cada venta depende de que alguien conteste: los pedidos que llegan fuera de horario se pierden.',
    },
    {
      titulo: 'Sin chat ni botón de WhatsApp en la web',
      costo: 'El cliente con una duda no tiene cómo preguntarle rápido, y se va a otro lado.',
    },
  ],
  mejoras_web: ['Adaptar el diseño al celular', 'Poner el botón de WhatsApp a la vista'],
  redes: ['Instagram', 'Facebook'],
  tecnologias: ['WordPress'],
  propuesta: {
    beneficio:
      'encuentre cualquier producto del inventario en segundos, haga cotizaciones rápidas y controle la caja desde el celular',
    productos: [
      'Sistema POS con inventario',
      'Catálogo por WhatsApp',
      'Facturación electrónica DIAN',
    ],
    caso_real: '',
  },
};

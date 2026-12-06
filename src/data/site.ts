export const site = {
  name: 'Ropa Maipú',
  byline: 'by Ivana Racca',
  fullName: 'Ropa Maipú by Ivana Racca',
  tagline: 'Ropa usada, nuevas oportunidades.',
  description:
    'Ropa usada y prendas de segunda mano en Maipú, Mendoza. Elegí lo tuyo y coordinamos la entrega: envío a domicilio o retiro coordinado por WhatsApp.',
  location: 'Maipú, Mendoza, Argentina',
  whatsappNumber: '5492616706710',
  whatsappDisplay: '+54 9 261 670-6710',
  instagram: {
    handle: '@ropa.usada.maipu' as string | null,
    url: 'https://www.instagram.com/ropa.usada.maipu/' as string | null,
  },
};

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappGeneralMessage =
  '¡Hola! Vengo del sitio web de Ropa Maipú y quiero hacer una consulta.';

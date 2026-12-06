const faqs = [
  { question: '¿Dónde está Ropa Maipú?', answer: 'Ropa Maipú ofrece prendas de segunda mano en Maipú, Mendoza, Argentina. Las consultas y la coordinación de compra se realizan por WhatsApp.' },
  { question: '¿Cómo puedo consultar por una prenda?', answer: 'Explorá el catálogo y utilizá el botón de WhatsApp de la prenda que te interesa. Podés consultar medidas, estado y otros detalles antes de coordinar.' },
  { question: '¿Cómo confirmo si una prenda sigue disponible?', answer: 'La disponibilidad puede cambiar. Escribinos por WhatsApp para confirmar el estado actualizado antes de realizar la compra.' },
  { question: '¿Realizan entregas o se puede retirar?', answer: 'Se puede coordinar entrega personal a domicilio o retiro coordinado en Maipú. El día y el horario se acuerdan previamente por WhatsApp.' },
  { question: '¿Cómo consulto talles, medidas y estado?', answer: 'Cada ficha del catálogo muestra la información publicada de la prenda. Si necesitás medidas u otros detalles, podés solicitarlos por WhatsApp.' },
];
export default function FaqSection() {
  return <section id="preguntas-frecuentes" className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-24">
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive-700">Preguntas frecuentes</p>
      <h2 className="mt-3 font-display text-4xl leading-tight text-forest-900 sm:text-5xl">Antes de elegir tu próxima prenda</h2>
      <p className="mt-4 leading-relaxed text-forest-800/75">Información práctica para comprar ropa de segunda mano en Maipú.</p>
    </div>
    <div className="mt-10 divide-y divide-forest-900/10 border-y border-forest-900/10">
      {faqs.map(({ question, answer }) => <details key={question} className="group py-5">
        <summary className="cursor-pointer list-none font-medium text-forest-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive-600">{question}<span aria-hidden className="float-right ml-4 text-olive-700 transition-transform group-open:rotate-45">+</span></summary>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-forest-800/75">{answer}</p>
      </details>)}
    </div>
  </section>;
}

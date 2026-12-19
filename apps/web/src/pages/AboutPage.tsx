export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sobre o newProjeto</h1>
      <div className="prose max-w-none text-gray-700 leading-relaxed space-y-4">
        <p>
          O <strong>newProjeto</strong> é uma plataforma moderna de suplementos, vitaminas e bem-estar, integrada entre site, aplicativo e painel administrativo.
        </p>
        <p>
          Nossa missão é oferecer produtos de qualidade, com ingredientes registrados e alegações em conformidade com as normas da ANVISA (RDC 243/2018).
        </p>
        <p className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-sm">
          ⚠️ Suplementos alimentares não são medicamentos e não substituem uma alimentação equilibrada e hábitos de vida saudáveis. Consulte sempre um médico ou nutricionista.
        </p>
      </div>
    </div>
  )
}

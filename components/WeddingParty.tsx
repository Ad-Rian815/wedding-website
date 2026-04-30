export default function WeddingParty() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Wedding Party</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold">Bridesmaid</h3>
          </div>
          <div className="text-center">
            <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold">Bridesmaid</h3>
          </div>
          <div className="text-center">
            <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold">Groomsman</h3>
          </div>
          <div className="text-center">
            <div className="bg-gray-200 w-32 h-32 rounded-full mx-auto mb-4"></div>
            <h3 className="text-xl font-semibold">Groomsman</h3>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Gallery() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            Photo 1
          </div>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            Photo 2
          </div>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
            Photo 3
          </div>
        </div>
      </div>
    </section>
  )
}

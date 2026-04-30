export default function FAQ() {
  const faqs = [
    {
      question: "What time should we arrive?",
      answer: "Please arrive 15 minutes before the ceremony begins."
    },
    {
      question: "Can we bring a guest?",
      answer: "Please see your invitation for details about additional guests."
    },
    {
      question: "What is the dress code?",
      answer: "Black tie optional. See invitation for more details."
    },
    {
      question: "Where is the parking?",
      answer: "Parking is available on-site at the venue."
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">{faq.question}</h3>
              <p className="text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

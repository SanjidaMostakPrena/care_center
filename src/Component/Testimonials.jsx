export default function Testimonials() {
  return (
    <section className="py-16 text-center">
      <h2 className="text-3xl font-semibold mb-10">
        Why People Trust Care.xyz
      </h2>

      <div className="flex flex-wrap justify-center gap-8">
        <div>
          <h3 className="text-4xl font-bold text-blue-600">5,000+</h3>
          <p className="text-gray-600">Happy Families</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">1,200+</h3>
          <p className="text-gray-600">Verified Caregivers</p>
        </div>
        <div>
          <h3 className="text-4xl font-bold text-blue-600">98%</h3>
          <p className="text-gray-600">Satisfaction Rate</p>
        </div>
      </div>
    </section>
  );
}

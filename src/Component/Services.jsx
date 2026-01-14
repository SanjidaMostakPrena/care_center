import Link from "next/link";

const services = [
  {
    id: "baby-care",
    title: "Baby Care",
    description: "Professional babysitting services for your children.",
  },
  {
    id: "elderly-care",
    title: "Elderly Care",
    description: "Compassionate care for senior family members.",
  },
  {
    id: "sick-care",
    title: "Sick People Care",
    description: "Special home care for sick or recovering patients.",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-100 py-16">
      <h2 className="text-3xl font-semibold text-center mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-4">
              {service.description}
            </p>
            <Link
              href={`/service/${service.id}`}
              className="text-blue-600 font-medium"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

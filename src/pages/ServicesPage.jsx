import '../styles/services.css';

const services = [
  { id: 1, name: 'Blow Dry & Style', description: 'Shampoo, blow dry, and finish', price: '$45' },
  { id: 2, name: 'Cut & Style', description: 'Consultation, cut, blow dry, and finish', price: '$75' },
  { id: 3, name: 'Full Colour', description: 'Single process colour, shampoo, and blow dry', price: '$120' },
  { id: 4, name: 'Highlights', description: 'Partial or full highlights with toner', price: '$160' },
  { id: 5, name: 'Keratin Treatment', description: 'Smoothing treatment, lasts up to 3 months', price: '$200' },
  { id: 6, name: 'Scalp Treatment', description: 'Deep nourishing treatment for scalp health', price: '$55' },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Gloss & Co</h1>
        <p>Premium hair services in the heart of the city</p>
      </div>
      <div className="services-grid">
        {services.map(service => (
          <div className ="service-card" key={service.id}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <p className="service-price">{service.price}</p>
            <button className="book-button">Book Now</button>
          </div>
        ))}
      </div>
      <div className="services-footer">
        <p>© 2025 Gloss & Co</p>
      </div>
    </div>
  );
}

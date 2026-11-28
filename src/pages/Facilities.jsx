import FacilityCard from '../components/FacilityCard';
import './PageHero.css';

const facilities = [
  {
    title: 'The Gym',
    description: 'State-of-the-art fitness equipment with ocean views. Open 24/7 for our guests.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
  },
  {
    title: 'Poolside Bar',
    description: 'Refreshing cocktails and light bites by the infinity pool under the stars.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80',
  },
  {
    title: 'The Spa',
    description: 'Rejuvenate with our signature treatments and world-class therapists.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80',
  },
  {
    title: 'Swimming Pool',
    description: 'An infinity pool overlooking the crystal-clear ocean horizon.',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80',
  },
  {
    title: 'Restaurant',
    description: 'Fine dining with locally sourced ingredients and international cuisine.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
  },
  {
    title: 'Laundry',
    description: 'Premium laundry and dry-cleaning services available on request.',
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=600&q=80',
  },
];

const Facilities = () => {
  return (
    <>
      <section className="page-hero page-hero--facilities">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1>FACILITIES</h1>
          <p>We want your stay to be truly unforgettable. That is why we give special attention to every detail.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="facilities-grid">
            {facilities.map((item) => (
              <FacilityCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Facilities;

import RoomCard from '../components/RoomCard';
import './PageHero.css';

const rooms = [
  {
    title: 'Single Room',
    price: 147,
    description: 'Perfect for solo travelers. Comfortable bed, work desk and en-suite bathroom.',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
  },
  {
    title: 'Double Room',
    price: 199,
    description: 'Spacious room with a king-size bed, ideal for couples seeking comfort.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
  },
  {
    title: 'Twin Room',
    price: 189,
    description: 'Two single beds, perfect for friends or colleagues travelling together.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
  },
];

const Rooms = () => {
  return (
    <>
      <section className="page-hero page-hero--rooms">
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <h1>ROOMS AND RATES</h1>
          <p>Each of our bright, light-flooded rooms come with everything you could possibly need.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="rooms-grid">
            {rooms.map((room) => (
              <RoomCard key={room.title} {...room} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Rooms;

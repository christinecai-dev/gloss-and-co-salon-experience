import teamStyles from '../styles/team.module.css';
import stylistStyles from '../styles/stylist.module.css';


const stylists = [
  {
    id: 1,
    name: 'Aria Chen',
    specialty: 'Colour Specialist',
    bio: 'Aria has 10 years of experience in balayage and creative colour. Her work has been featured in Vogue Australia.',
  },
  {
    id: 2,
    name: 'Marcus Webb',
    specialty: 'Cuts & Texture',
    bio: 'Marcus trained in London and specialises in precision cuts for all hair types. Known for his signature textured finish.',
  },
  {
    id: 3,
    name: 'Priya Nair',
    specialty: 'Treatments & Care',
    bio: 'Priya is passionate about hair health. She leads our keratin and scalp treatment services.',
  },
];

export default function TeamPage() {
  return (
    <div className ={teamStyles.page}>
      <div className = {teamStyles.header}>
        <h1>Gloss & Co</h1>
        <p>Meet the Team</p>
      </div>
      <div className ={teamStyles.card}>
        <h2>Our Stylists</h2>
        <p>Every member of our team is fully qualified and passionate about making you look and feel your best.</p>
      </div>
      <div className={teamStyles.grid}>
        {stylists.map(stylist => (
          <div className={stylistStyles.card} key={stylist.id}>
            <h3 className={stylistStyles.name}>{stylist.name}</h3>
            <p className={stylistStyles.specialty}>{stylist.specialty}</p>
            <p className={stylistStyles.bio}>{stylist.bio}</p>
          </div>
        ))}
      </div>
      <div className={teamStyles.footer}>
        <p>© 2025 Gloss & Co</p>
      </div>
    </div>
  );
}

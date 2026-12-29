import aryanJhaPhoto from '../assets/founders/aryan-jha.jpg'
import ayushTiwariPhoto from '../assets/founders/ayush-tiwari.jpg'

// ============================================================================
// FOUNDERS DATA (Single Source of Truth)
// Replace photoUrl, bio, and linkedin placeholders when officially approved.
// ============================================================================

export const foundersSectionData = {
  heading: 'Meet Our Founders',
  subheading: 'The People Behind the Vision',
  description:
    'ARYNEX Technologies is driven by a vision to build innovative technology solutions that simplify businesses and create meaningful digital experiences. Meet the founders working behind this vision.',
}

export const foundersData = [
  {
    id: 'aryan-jha',
    initials: 'AJ',
    fullName: 'Aryan Jha',
    designation: 'Founder & CEO',
    bio: 'Aryan leads the vision, business strategy and growth of ARYNEX Technologies, focusing on innovative software products and digital solutions.',
    photoUrl: aryanJhaPhoto,
    linkedin: 'https://www.linkedin.com/in/aryan-jha-42133436b/',
  },
  {
    id: 'ayush-tiwari',
    initials: 'AT',
    fullName: 'Ayush Tiwari',
    designation: 'Co-Founder & CTO',
    bio: 'Ayush leads technology and software development at ARYNEX Technologies, focusing on building reliable and innovative digital solutions.',
    photoUrl: ayushTiwariPhoto,
    linkedin: 'https://www.linkedin.com/in/ayushuvitiwari',
  },
]

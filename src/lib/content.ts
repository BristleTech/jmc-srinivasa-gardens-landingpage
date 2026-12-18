// Project details taken from https://shrigurukeshavprojects.com/projects/jmc-srinivasa-gardens
export const project = {
  name: 'JMC Srinivasa Garden',
  developer: 'Shri Gurukeshav Projects',
  website: 'https://shrigurukeshavprojects.com',
  locality: 'Chittoor, Andhra Pradesh',
  address: 'Near SITAMS Engineering College, Chittoor, Andhra Pradesh',
  approval: 'RERA & Municipal Approved',
  // Range of the plots listed on the availability schedule.
  plotRange: '1,243–2,749 sq. ft.',
  totalPlots: '108',
  availablePlots: '41',
  roadWidth: '30 & 40 ft.',
  // YouTube video shown in the About section (from https://youtu.be/AZXddLU-bgo)
  videoId: 'AZXddLU-bgo',
  phoneDisplay: '+91 81225 44644',
  emailDisplay: 'sales@shrigurukeshavprojects.com',
  phone: '+918122544644',
  email: 'sales@shrigurukeshavprojects.com',
  // WhatsApp number with country code, digits only.
  whatsapp: '918122544644',
  // Google Maps directions. Replace with the exact site pin (a maps.app.goo.gl link) once available.
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('JMC Srinivasa Gardens, Murukambattu, Chittoor, Andhra Pradesh')}`,
  socials: [
    { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61563115366463' },
    { label: 'YouTube', url: 'https://www.youtube.com/@ShriGurukeshavProjects-2' },
  ],
}

export const brochurePdf = '/brochure/jmc-srinivasa-gardens-brochure.pdf'
export const layoutPdf = '/brochure/jmc-srinivasa-gardens-layout.pdf'

export const nav: [label: string, id: string][] = [
  ['Home', 'home'],
  ['About Project', 'about'],
  ['Project Highlights', 'highlights'],
  ['Amenities', 'amenities'],
  ['Location', 'location'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
]

export const footerLinks: [label: string, id: string][] = [
  ['About', 'about'],
  ['Layouts', 'plots'],
  ['Amenities', 'amenities'],
  ['Gallery', 'gallery'],
  ['Location', 'location'],
  ['Contact', 'contact'],
]

// Site photographs (public/images/jmc-*.webp).
export const photos: [image: string, alt: string][] = [
  ['jmc-aerial', 'Aerial view of the layout'],
  ['jmc-entrance', 'Entrance, park & site office'],
  ['jmc-play-area', 'Children’s play area & park'],
  ['jmc-compound-wall', 'Compound wall & water tank'],
]

// Plots on the published availability schedule: [plot number, extent in sq. ft.]
export const availablePlots: { phase: string; plots: [no: string, sqft: string][] }[] = [
  {
    phase: 'Phase 1',
    plots: [
      ['02', '2,068'],
      ['10', '2,208'],
      ['11', '2,232'],
      ['24', '1,243'],
      ['33', '1,320'],
      ['39', '1,773'],
      ['40', '1,649'],
      ['41', '1,719'],
      ['46', '1,320'],
      ['47', '1,600'],
      ['60', '1,320'],
      ['61', '1,320'],
      ['62', '1,320'],
      ['66', '1,320'],
      ['67', '1,586'],
    ],
  },
  {
    phase: 'Phase 2',
    plots: [
      ['01', '2,270'],
      ['02', '2,571'],
      ['03', '2,464'],
      ['04', '2,479'],
      ['05', '2,749'],
      ['06', '1,567'],
      ['07', '1,331'],
      ['08', '1,369'],
      ['15', '1,320'],
      ['16', '1,320'],
      ['17', '1,320'],
      ['18', '1,320'],
      ['19', '1,320'],
      ['20', '1,391'],
      ['21', '1,376'],
      ['22', '1,390'],
      ['23', '1,391'],
      ['29', '1,320'],
      ['30', '1,320'],
      ['31', '1,320'],
      ['32', '1,320'],
      ['33', '1,320'],
      ['34', '1,391'],
      ['35', '1,397'],
      ['36', '1,587'],
      ['37', '1,625'],
    ],
  },
]

export type Layout = { name: string; code: string; image: string; alt: string; url: string }

// Leave url empty to show a "site is under development" message; add the link once the site is live.
export const layouts: Layout[] = [
  { name: 'VelMurugan Layout', code: 'A', image: '/images/layout-velmurugan.webp', alt: 'Tree-lined roads and open plots at VelMurugan Layout', url: 'https://velmurugan-blush.vercel.app/' },
  { name: 'Om Shakthi Nagar Layout', code: 'B', image: '/images/layout-om-shakthi.webp', alt: 'Entrance arch of Om Shakthi Nagar Layout', url: 'https://omshakthi-layout-landingpage.vercel.app/' },
  { name: 'JMC Boulevard Layout', code: 'C', image: '/images/layout-jmc-boulevard.webp', alt: 'Aerial view of JMC Boulevard Layout', url: 'https://jmc-boulevard-landingpage.vercel.app/' },
]

// Images starting with "jmc-" are site photographs; the rest are illustrative.
export const amenities: [title: string, detail: string, image: string, icon: string][] = [
  ['Green Park', 'A dedicated open green space for residents to relax and unwind.', 'jmc-entrance', 'leaf'],
  ['Children’s Play Area', 'A safe play area for children within the community.', 'jmc-play-area', 'home'],
  ['30 & 40 Feet Roads', 'Wide internal roads for easy access and comfortable movement.', 'jmc-aerial', 'road'],
  ['Trees in Front of Every Plot', 'Green landscaping with trees lining the plots.', 'park', 'leaf'],
  ['Underground Drainage', 'A drainage network laid underground across the development.', 'infrastructure', 'layers'],
  ['24×7 Water Supply', 'Round-the-clock water, with a water connection for each plot.', 'jmc-compound-wall', 'drop'],
  ['Street Lights', 'Street lighting along the roads across the layout.', 'road', 'sun'],
  ['Compound Wall', 'A compound wall enclosing the entire development.', 'jmc-compound-wall', 'gate'],
  ['CCTV Security', 'Round-the-clock CCTV surveillance for peace of mind.', 'entrance', 'shield'],
  ['Ready for Construction', 'Plots are ready for you to start building your home.', 'site', 'check'],
]

export type Landmark = { name: string; km: string; min: string }

// SITAMS and Apollo University distances are from the project page. The rest are road distances from
// OpenStreetMap routing (OSRM) starting at SITAMS; times are ranges to allow for traffic.
export const landmarks: { name: string; icon: string; places: Landmark[] }[] = [
  {
    name: 'Education',
    icon: 'book',
    places: [
      { name: 'SITAMS Engineering College', km: '0.5', min: '1–2' },
      { name: 'Apollo University', km: '2.5', min: '4–6' },
      { name: 'PCR Government College', km: '7.0', min: '7–12' },
      { name: 'Narayana Junior College', km: '7.6', min: '8–13' },
      { name: 'Good Shepherd School', km: '8.3', min: '8–13' },
    ],
  },
  {
    name: 'Healthcare',
    icon: 'cross',
    places: [
      { name: 'Apollo Hospitals', km: '3.9', min: '6–10' },
      { name: 'Aashraya Multi Speciality Hospital', km: '5.5', min: '6–10' },
      { name: 'District Hospital, Chittoor', km: '5.8', min: '8–13' },
      { name: 'Life Line Hospitals', km: '6.7', min: '7–12' },
      { name: 'CMC Vellore', km: '48', min: '45–60' },
    ],
  },
  {
    name: 'Transport',
    icon: 'road',
    places: [
      { name: 'Murukambattu Junction', km: '2.9', min: '4–6' },
      { name: 'APSRTC Bus Station', km: '6.7', min: '8–13' },
      { name: 'Chittoor Railway Station', km: '6.8', min: '7–12' },
      { name: 'Katpadi Junction', km: '37', min: '37–50' },
      { name: 'Tirupati Airport', km: '83', min: '65–90' },
    ],
  },
  {
    name: 'Leisure',
    icon: 'bag',
    places: [
      { name: 'Chittoor Park', km: '6.0', min: '7–12' },
      { name: 'Raghava Theatre', km: '7.3', min: '7–12' },
      { name: 'More Supermarket', km: '7.5', min: '7–12' },
      { name: 'Reliance Mart', km: '8.6', min: '8–13' },
      { name: 'Kanipakam Vinayaka Temple', km: '10.5', min: '11–18' },
    ],
  },
]

export const advantages: [icon: string, title: string, detail: string][] = [
  ['book', '500 m from SITAMS', 'Just a short walk from SITAMS Engineering College.'],
  ['book', '2.5 km from Apollo University', 'A quick drive to Apollo University.'],
  ['road', 'Wide 30 & 40 ft. Roads', 'Wide internal roads for easy access and movement.'],
  ['shield', 'Security & Infrastructure', 'A compound wall and round-the-clock CCTV security.'],
]

export const quickFacts: [icon: string, label: string, value: string][] = [
  ['pin', 'Project Location', 'Chittoor, AP'],
  ['area', 'Plot Sizes', project.plotRange],
  ['grid', 'Total Plots', `${project.totalPlots} plots`],
  ['shield', 'Approval', project.approval],
]

export const highlights: [icon: string, value: string, title: string][] = [
  ['grid', project.totalPlots, 'Total Plots'],
  ['check', project.availablePlots, 'Available Plots'],
  ['area', '1,243–2,232', 'Plot Sizes (sq. ft.)'],
  ['road', project.roadWidth, 'Internal Road Width'],
  ['shield', 'RERA', '& Municipal Approved'],
]

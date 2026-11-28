export const BRAND = {
  name: 'Ensoko',
  year: '2018',
  fullName: 'Ensoko Class of 2018',
  tagline: 'KCPE Alumni Community',
  description: 'Official website of Ensoko Class of 2018 — KCPE alumni community',
}

export const OFFICERS = [
  {
    role: 'Chairman',
    name: 'Davis Mochama',
    message: 'Together we rise.',
    photo: '/images/chairman.jpg',
  },
  {
    role: 'Treasurer',
    name: 'Johnson Mogere',
    message: 'Transparency in every shilling.',
    photo: '/images/treasurer.jpg',
    whatsapp: '254704514855', 
  },
  {
    role: 'Secretary',
    name: 'Ian Oino',
    message: 'Every voice matters.',
    photo: '/images/secretary.jpg',
  },
] as const

export const MEMORIAL = {
  teacherName: 'Joseph Okoth (Joseck Angasa)',
  title: 'A Life of Purpose, Service and Love',
  tribute: 'Today, we gather with heavy hearts yet grateful spirits to bid farewell to our beloved teacher. He was a devoted family man, a committed friend, a hardworking and responsible citizen, and a man of integrity. Joseck lived a life of kindness, humility and service to others. He touched many lives with his generous heart, wise counsel and constant support.',
  legacy: 'Joseck Angasa’s legacy is one of love, hard work and unwavering support. He will be remembered for his dedication, his cheerful spirit, and his willingness to help others, even in difficult times.',
  prayer: 'May God, the giver of life, grant him eternal rest, forgive his shortcomings, and welcome him into His glorious kingdom. May His family and loved ones find strength and peace in this time of grief. Amen.',
  photo: '/images/memorial.jpg',
}

export const SACCO = {
  targetAmount: 0,
  raisedAmount: 0,
  currency: 'KSh',
  thisWeek: { recipient: 'Not started', amount: 0, status: 'pending' as const },
  nextWeek: { recipient: 'Not started', amount: 0, status: 'pending' as const },
}

export const NAV = [
  { label: 'Home',   href: '/',        icon: 'home' },
  { label: 'Posts',  href: '/posts',   icon: 'news' },
  { label: 'SACCO',  href: '/sacco',   icon: 'wallet' },
  { label: 'Views',  href: '/views',   icon: 'chat' },
  { label: 'Me',     href: '/dashboard', icon: 'user' },
]
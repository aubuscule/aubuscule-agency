// Referrals shown through the shared <Testimonial /> card. Quotes stay in French in every
// language (verbatim); names and photos are language-neutral, roles live in messages
// (testimonials.roles.<slug>).
export type TestimonialData = {
  slug: 'yovanny' | 'guy' | 'rakel' | 'fabrice'
  quote: string
  name: string
  photo: string
}

export const TESTIMONIALS: Record<TestimonialData['slug'], TestimonialData> = {
  yovanny: {
    slug: 'yovanny',
    quote: '« Ravi du travail d\'Aubuscule ! Ils ont parfaitement su immortaliser mon univers et l\'âme de mes UDU, que ce soit pour le catalogue ou en plein jeu. Je recommande à 100 % »',
    name: 'Yovanny Adant',
    photo: '/img/yovanny-adant.png',
  },
  guy: {
    slug: 'guy',
    quote: "« Bosser avec Aubuscule c'est la créativité et la bonne humeur assurée pour un résultat qui déchire sa mère la congolaise »",
    name: 'Guy Waku',
    photo: '/img/guy-waku.webp',
  },
  rakel: {
    slug: 'rakel',
    quote: "« Aubuscule a su capturer avec beaucoup de sensibilité la nouvelle énergie du projet Solia ; les photos de groupe sont superbes, modernes et fidèles à notre univers. »",
    name: 'Rakel Gigot',
    photo: '/img/rakel-gigot.jpg',
  },
  fabrice: {
    slug: 'fabrice',
    quote: '« Aubuscule a conçu un système de booking sur Notion et IA d\'une efficacité redoutable, parfaitement adapté aux réalités des musiciens professionnels. »',
    name: 'Fabrice Alleman',
    photo: '/img/fabrice-alleman.png',
  },
}

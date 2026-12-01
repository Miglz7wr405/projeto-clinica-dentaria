// Dados reais da Dental House (fonte: landing page, site, Instagram e Google — ver dados-clinica.md).
// Nada aqui é inventado: números e textos vêm da própria clínica.

export type L = { pt: string; en: string };

export const clinic = {
  name: 'Dental House',
  legalName: 'Dental House — Clínica de Medicina Dentária, Lda',
  founded: 2000,
  years: 26,
  patients: 7000,
  rating: 5.0,
  reviewsCount: 278,
  phone: '+351 239 832 495',
  phoneHref: 'tel:+351239832495',
  mobiles: [
    { label: '+351 936 306 025', href: 'tel:+351936306025' },
    { label: '+351 929 014 030', href: 'tel:+351929014030' },
  ],
  whatsapp: '351936306025',
  email: 'geral@mydentalhouse.com',
  address: {
    line1: 'Centro Comercial D. Dinis',
    line2: 'Av. Fernão de Magalhães 170, 1.º andar, Loja 17',
    line3: '3000-171 Coimbra',
  },
  mapEmbed: 'https://maps.google.com/maps?q=6H69%2BH3%20Coimbra&t=m&z=16&output=embed&iwloc=near',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Dental+House+Coimbra+Av.+Fern%C3%A3o+de+Magalh%C3%A3es+170',
  instagram: 'https://www.instagram.com/mydentalhousecoimbra/',
  instagramHandle: '@mydentalhousecoimbra',
  facebook: 'https://www.facebook.com/mydentalhouse.pt',
  ers: 'E110252',
  license: '766/2011',
  nipc: '504791656',
};

// Horário: seg–sex 9h–13h e 14h–19h (site); quinta até às 18h (Google). Fim de semana fechado.
export const schedule = {
  // 0 = domingo … 6 = sábado ; [início, fim] em minutos
  blocks: (day: number): [number, number][] => {
    if (day === 0 || day === 6) return [];
    const close = day === 4 ? 18 * 60 : 19 * 60;
    return [
      [9 * 60, 13 * 60],
      [14 * 60, close],
    ];
  },
  slotMinutes: 30,
};

export type Treatment = {
  id: string;
  title: L;
  short: L;
  text: L;
  image: string;
  video?: string;
};

const img = (n: string) => `/media/tratamentos/${n}.webp`;

export const treatments: Treatment[] = [
  {
    id: 'implantes',
    title: { pt: 'Implantes Dentários', en: 'Dental Implants' },
    short: { pt: 'Substituir um dente perdido com naturalidade', en: 'Replace a lost tooth, naturally' },
    text: {
      pt: 'Nada é melhor do que preservar os dentes naturais. Mas quando isso não é possível, o implante dentário continua a ser, para nós, a melhor forma de substituir um dente perdido, com segurança e naturalidade no resultado.',
      en: 'Nothing beats keeping your natural teeth. When that is not possible, a dental implant is, for us, the best way to replace a lost tooth — safely and with a natural-looking result.',
    },
    image: img('implantes-dentarios'),
  },
  {
    id: 'dentes-1-dia',
    title: { pt: 'Dentes Fixos em 1 Dia', en: 'Fixed Teeth in 1 Day' },
    short: { pt: 'Um novo sorriso no mesmo dia', en: 'A new smile on the same day' },
    text: {
      pt: 'Em casos selecionados, os dentes fixos num dia são uma verdadeira mudança de vida. No mesmo dia, uma nova dentição, um novo sorriso, estabilidade e confiança renovadas.',
      en: 'In selected cases, fixed teeth in one day are truly life-changing. On the same day: new teeth, a new smile, stability and renewed confidence.',
    },
    image: img('dentes-fixos-1-dia'),
  },
  {
    id: 'facetas',
    title: { pt: 'Facetas Dentárias', en: 'Dental Veneers' },
    short: { pt: 'O sorriso mais bonito que a estética permite', en: 'The most beautiful smile aesthetics allows' },
    text: {
      pt: 'Quando o objetivo é alcançar o sorriso mais bonito que a estética dentária permite hoje, as facetas dentárias são o tratamento de excelência. Uma transformação luminosa, confiante e verdadeiramente icónica.',
      en: 'When the goal is the most beautiful smile modern dental aesthetics can offer, veneers are the treatment of excellence. A luminous, confident and truly iconic transformation.',
    },
    image: img('facetas-dentarias'),
  },
  {
    id: 'filosofia-4dh',
    title: { pt: 'Filosofia 4DH', en: '4DH Philosophy' },
    short: { pt: 'Veja o seu futuro sorriso antes do tratamento', en: 'See your future smile before treatment' },
    text: {
      pt: 'Uma abordagem exclusiva da Dental House. Depois de avaliado o caso pelas várias especialidades, é feito em laboratório um modelo do seu novo sorriso, que experimenta na boca antes do tratamento. Assim vê, sente e reconhece como seu o resultado final.',
      en: 'An approach exclusive to Dental House. After your case is assessed by our specialists, a model of your new smile is made in the lab and tried in your mouth before treatment — so you can see, feel and recognise the final result as your own.',
    },
    image: img('filosofia-4dh'),
  },
  {
    id: 'odontopediatria',
    title: { pt: 'Odontopediatria', en: 'Paediatric Dentistry' },
    short: { pt: 'Sorrisos pequenos, cuidados grandes', en: 'Little smiles, great care' },
    text: {
      pt: 'Consultas pensadas para crianças, num ambiente calmo e acolhedor. Temos um espaço próprio para os mais pequenos aguardarem tranquilamente.',
      en: 'Appointments designed for children, in a calm and welcoming setting — with a dedicated space for little ones to wait comfortably.',
    },
    image: img('odontopediatria'),
    video: '/media/videos/odontopediatria-sorriso-crianca.mp4',
  },
  {
    id: 'ortodontia',
    title: { pt: 'Ortodontia Fixa', en: 'Fixed Orthodontics' },
    short: { pt: 'Função, estética e confiança', en: 'Function, aesthetics and confidence' },
    text: {
      pt: 'A ortodontia fixa é mais do que alinhar dentes: é criar uma nova imagem de si próprio, onde função, estética e confiança se encontram de forma sólida e duradoura.',
      en: 'Fixed orthodontics is more than straightening teeth: it creates a new image of yourself, where function, aesthetics and confidence meet in a lasting way.',
    },
    image: img('ortodontia-fixa'),
  },
  {
    id: 'alinhadores',
    title: { pt: 'Alinhadores Invisíveis', en: 'Clear Aligners' },
    short: { pt: 'Discretos, confortáveis, eficazes', en: 'Discreet, comfortable, effective' },
    text: {
      pt: 'O tratamento mais desejado da atualidade: alinha os dentes mantendo a estética durante todo o tratamento, com conforto, discrição e resultados visíveis em menos tempo.',
      en: 'Today’s most desired treatment: straighten your teeth while keeping your smile looking great throughout — comfortable, discreet and with visible results sooner.',
    },
    image: img('alinhadores-invisiveis'),
  },
  {
    id: 'gbt',
    title: { pt: 'Higiene Oral GBT', en: 'GBT Oral Hygiene' },
    short: { pt: 'Quase um spa dentário', en: 'Almost a dental spa' },
    text: {
      pt: 'O GBT — Guided Biofilm Therapy, da EMS, é a mais recente abordagem de higiene oral. Mais confortável, mais eficiente e muito menos invasiva, transforma a limpeza dentária numa experiência surpreendentemente agradável.',
      en: 'GBT — Guided Biofilm Therapy by EMS — is the latest approach to oral hygiene. More comfortable, more efficient and far less invasive, it turns a dental cleaning into a surprisingly pleasant experience.',
    },
    image: img('higiene-oral-gbt'),
  },
  {
    id: 'branqueamento',
    title: { pt: 'Branqueamento', en: 'Teeth Whitening' },
    short: { pt: 'Luminoso, natural e seguro', en: 'Bright, natural and safe' },
    text: {
      pt: 'No branqueamento dentário, privilegiamos acima de tudo a segurança e a estabilidade do resultado, para um sorriso mais luminoso, natural e cuidado a longo prazo.',
      en: 'In teeth whitening we put safety and long-lasting results first, for a brighter, natural smile that stays cared for.',
    },
    image: img('branqueamento'),
  },
  {
    id: 'cirurgia',
    title: { pt: 'Cirurgia Oral', en: 'Oral Surgery' },
    short: { pt: 'Técnicas avançadas como o PRF', en: 'Advanced techniques such as PRF' },
    text: {
      pt: 'Médicos dentistas com vasta experiência clínica e uma abordagem cuidada e segura. Recorremos a técnicas como o PRF (plasma rico em fatores de crescimento), que ajudam a uma cicatrização mais rápida e a menos incómodo no pós-operatório.',
      en: 'Highly experienced dentists with a careful, safe approach. We use techniques such as PRF (platelet-rich fibrin) to help faster healing and less post-operative discomfort.',
    },
    image: img('cirurgia-oral'),
  },
];

export const otherTreatments: L[] = [
  { pt: 'Próteses dentárias', en: 'Dentures' },
  { pt: 'Periodontologia', en: 'Periodontics' },
  { pt: 'Endodontia', en: 'Endodontics' },
  { pt: 'Disfunções temporomandibulares', en: 'TMJ disorders' },
  { pt: 'Imagiologia digital', en: 'Digital imaging' },
  { pt: 'Nutrição', en: 'Nutrition' },
  { pt: 'Fisioterapia', en: 'Physiotherapy' },
];

export type Member = { name: string; role: L; photo?: string; founder?: boolean };

export const team: Member[] = [
  { name: 'Dra. Paula Clemente', role: { pt: 'Médica Dentista · Fundadora', en: 'Dentist · Co-founder' }, photo: '/media/equipa/paula-clemente.webp', founder: true },
  { name: 'Dr. Rodrigo Gouveia', role: { pt: 'Médico Dentista · Fundador', en: 'Dentist · Co-founder' }, photo: '/media/equipa/rodrigo-gouveia.webp', founder: true },
  { name: 'Dra. Mariana Salgado', role: { pt: 'Médica Dentista', en: 'Dentist' }, photo: '/media/equipa/mariana-salgado.webp' },
  { name: 'Dra. Patrícia Diogo', role: { pt: 'Médica Dentista', en: 'Dentist' } },
  { name: 'Ana Febra', role: { pt: 'Assistente', en: 'Dental assistant' }, photo: '/media/equipa/ana-febra.webp' },
  { name: 'Sónia Martins', role: { pt: 'Assistente', en: 'Dental assistant' }, photo: '/media/equipa/sonia-martins.webp' },
  { name: 'Susana Simões', role: { pt: 'Assistente', en: 'Dental assistant' } },
  { name: 'Sabrina Martins', role: { pt: 'Assistente', en: 'Dental assistant' } },
  { name: 'Ana Maria', role: { pt: 'Rececionista', en: 'Receptionist' } },
  { name: 'Juliana Sampaio', role: { pt: 'Rececionista', en: 'Receptionist' }, photo: '/media/equipa/juliana-sampaio.webp' },
];

// Avaliações reais (capturas do Google publicadas pela clínica)
export const reviews = [
  {
    name: 'Anna Skalstak',
    text: {
      pt: 'Compareci para uma consulta de rotina devido a uma possível emergência. Consegui agendar uma consulta no mesmo dia em que liguei e pude fazer o exame adequado. Todos nesta clínica foram muito gentis e prestaram um serviço profissional de altíssima qualidade. Recomendo sinceramente.',
      en: 'I came in for a possible dental emergency. I got an appointment the same day I called and had the proper exam. Everyone at this clinic was very kind and provided a highly professional service. I sincerely recommend it.',
    },
  },
  {
    name: 'Nuno Henriques',
    text: {
      pt: 'Profissionais de excelência. Há mais de 20 anos que sou acompanhado nesta clínica. Rigor, transparência com aposta clara na inovação.',
      en: 'Outstanding professionals. I have been a patient here for over 20 years. Rigour and transparency, with a clear commitment to innovation.',
    },
  },
  {
    name: 'Gabriel',
    text: {
      pt: 'Excelentes profissionais, simpáticos e serviço de muita qualidade. Recomendo.',
      en: 'Excellent, friendly professionals and a very high-quality service. Recommended.',
    },
  },
  {
    name: 'Miguel Braga',
    text: {
      pt: 'Sou sempre muito bem atendido. Preços dentro da média.',
      en: 'I am always very well looked after. Fair prices.',
    },
  },
];

export const beforeAfter = ['caso-1', 'caso-2', 'caso-3', 'caso-4', 'caso-5'];

export const tips = [
  { img: '/media/instagram/post-siso-1-raio-x-panoramico.webp', title: { pt: 'O meu siso nunca nasceu. E agora?', en: 'My wisdom tooth never came in. Now what?' } },
  { img: '/media/instagram/post-carie-sem-dor.webp', title: { pt: 'Não dói? Pode ter uma cárie na mesma', en: 'No pain? You may still have a cavity' } },
  { img: '/media/instagram/post-alinhadores-22-horas.webp', title: { pt: 'Alinhadores: 22 horas fazem a diferença', en: 'Aligners: 22 hours make the difference' } },
  { img: '/media/instagram/post-diabetes-gengivas.webp', title: { pt: 'A diabetes também afeta as gengivas', en: 'Diabetes affects your gums too' } },
  { img: '/media/instagram/dra-paula-limpeza-mito-verdade.webp', title: { pt: 'A limpeza desgasta os dentes? Mito ou verdade', en: 'Does cleaning wear teeth down? Myth or fact' } },
  { img: '/media/instagram/post-siso-5-nem-todos-removidos.webp', title: { pt: 'Nem todos os sisos precisam de ser removidos', en: 'Not every wisdom tooth must come out' } },
];

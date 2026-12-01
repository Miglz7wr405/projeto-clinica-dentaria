import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { L } from '../data/clinic';

export type Lang = 'pt' | 'en';

const dict = {
  nav: {
    about: { pt: 'Sobre', en: 'About' },
    treatments: { pt: 'Tratamentos', en: 'Treatments' },
    results: { pt: 'Resultados', en: 'Results' },
    team: { pt: 'Equipa', en: 'Team' },
    contacts: { pt: 'Contactos', en: 'Contact' },
    book: { pt: 'Marcar consulta', en: 'Book a visit' },
  },
  hero: {
    eyebrow: { pt: 'Clínica de Medicina Dentária · Coimbra', en: 'Dental Clinic · Coimbra, Portugal' },
    title1: { pt: 'A casa do seu', en: 'The home of your' },
    title2: { pt: 'novo sorriso.', en: 'new smile.' },
    lead: {
      pt: 'Há mais de 26 anos a cuidar de sorrisos com rigor, conforto e confiança — com uma equipa especializada e tecnologia de ponta, no centro de Coimbra.',
      en: 'Caring for smiles with precision, comfort and trust for over 26 years — a specialised team and advanced technology in the heart of Coimbra.',
    },
    cta: { pt: 'Marcar consulta', en: 'Book an appointment' },
    cta2: { pt: 'Ver tratamentos', en: 'See treatments' },
    years: { pt: 'anos de experiência', en: 'years of experience' },
    patients: { pt: 'pacientes', en: 'patients' },
    reviews: { pt: 'avaliações no Google', en: 'Google reviews' },
    videoCard: { pt: 'Higiene Oral GBT — veja como é', en: 'GBT Oral Hygiene — see how it feels' },
    scroll: { pt: 'Descubra', en: 'Discover' },
  },
  marquee: [
    { pt: 'Avaliação', en: 'Assessment' },
    { pt: 'Planeamento', en: 'Planning' },
    { pt: 'Tratamento', en: 'Treatment' },
    { pt: 'Acompanhamento', en: 'Follow-up' },
    { pt: 'Atendimento em inglês', en: 'English spoken' },
    { pt: 'Urgências no próprio dia', en: 'Same-day emergencies' },
  ],
  about: {
    tag: { pt: 'Sobre nós', en: 'About us' },
    title: {
      pt: 'Uma clínica nascida do amor de um casal e da paixão por transformar sorrisos.',
      en: 'A clinic born from a couple’s love and a passion for transforming smiles.',
    },
    p1: {
      pt: 'Decorria o ano de 2000 quando a Dra. Paula Clemente e o Dr. Rodrigo Gouveia decidiram fundar a sua própria clínica. O objetivo: criar um lugar onde cada paciente se sentisse especial, acolhido, acompanhado e seguro.',
      en: 'It was the year 2000 when Dr. Paula Clemente and Dr. Rodrigo Gouveia decided to found their own clinic, with one goal: a place where every patient feels special, welcomed, cared for and safe.',
    },
    p2: {
      pt: 'Aguarde numa sala confortável enquanto toma um chá ou um café — e, se vier com os seus filhos, temos um espaço pensado para eles.',
      en: 'Wait in a comfortable lounge with a tea or coffee — and if you bring your children, there is a space designed just for them.',
    },
    founders: { pt: 'Fundadores', en: 'Founders' },
    stat1: { pt: 'Anos a cuidar de sorrisos', en: 'Years caring for smiles' },
    stat2: { pt: 'Pacientes acompanhados', en: 'Patients cared for' },
    stat3: { pt: 'Nota no Google', en: 'Google rating' },
  },
  treatments: {
    tag: { pt: 'Tratamentos', en: 'Treatments' },
    title: { pt: 'Tudo o que o seu sorriso precisa, num só lugar.', en: 'Everything your smile needs, in one place.' },
    more: { pt: 'Saber mais', en: 'Learn more' },
    book: { pt: 'Marcar este tratamento', en: 'Book this treatment' },
    also: { pt: 'Também fazemos', en: 'We also offer' },
    close: { pt: 'Fechar', en: 'Close' },
  },
  feature: {
    tag: { pt: 'Em destaque', en: 'Featured' },
    title: { pt: 'Higiene Oral GBT.', en: 'GBT Oral Hygiene.' },
    title2: { pt: 'Quase um spa dentário.', en: 'Almost a dental spa.' },
    text: {
      pt: 'A Guided Biofilm Therapy da EMS é a mais recente abordagem de higiene oral: identifica a placa com um corante, remove-a com ar, água e pó ultrafino e trata apenas onde é preciso. Mais confortável, mais eficiente, muito menos invasiva.',
      en: 'EMS Guided Biofilm Therapy is the latest approach to oral hygiene: plaque is revealed with a dye, removed with air, water and ultra-fine powder, and treated only where needed. More comfortable, more efficient, far less invasive.',
    },
    points: [
      { pt: 'Mais confortável e menos invasiva', en: 'More comfortable, less invasive' },
      { pt: 'Trata apenas onde é preciso', en: 'Treats only where needed' },
      { pt: 'Indicada também para implantes e aparelhos', en: 'Also suited to implants and braces' },
    ],
    sound: { pt: 'Ativar som', en: 'Sound on' },
    mute: { pt: 'Sem som', en: 'Mute' },
  },
  rehab: {
    tag: { pt: 'Reabilitação oral', en: 'Oral rehabilitation' },
    title1: { pt: 'Uma solução para', en: 'A solution for' },
    titleAccent: { pt: 'cada caso', en: 'every case' },
    title2: { pt: ' clínico.', en: '.' },
    items: [
      {
        t: { pt: 'Implantes dentários', en: 'Dental implants' },
        d: { pt: 'A forma mais segura e natural de substituir um dente perdido.', en: 'The safest, most natural way to replace a lost tooth.' },
      },
      {
        t: { pt: 'Dentes fixos em 1 dia', en: 'Fixed teeth in 1 day' },
        d: { pt: 'Em casos selecionados, sai da clínica com um novo sorriso no mesmo dia.', en: 'In selected cases, leave with a new smile the very same day.' },
      },
      {
        t: { pt: 'Filosofia 4DH', en: '4DH Philosophy' },
        d: { pt: 'Experimente o seu futuro sorriso antes de começar o tratamento.', en: 'Try on your future smile before treatment begins.' },
      },
      {
        t: { pt: 'Cirurgia com PRF', en: 'Surgery with PRF' },
        d: { pt: 'Fatores de crescimento do próprio paciente para cicatrizar mais depressa.', en: 'Your own growth factors for faster healing.' },
      },
    ],
    note: {
      pt: 'Diagnóstico com raio-X digital de última geração, feito na hora, na própria clínica.',
      en: 'Diagnosis with state-of-the-art digital X-ray, done on the spot at the clinic.',
    },
  },
  results: {
    tag: { pt: 'Resultados reais', en: 'Real results' },
    title: { pt: 'Mais de 7000 sorrisos transformados.', en: 'Over 7,000 smiles transformed.' },
    text: {
      pt: 'Casos reais de pacientes da Dental House. Arraste para comparar o antes e o depois.',
      en: 'Real Dental House patients. Drag to compare before and after.',
    },
    before: { pt: 'Antes', en: 'Before' },
    after: { pt: 'Depois', en: 'After' },
    case: { pt: 'Caso real', en: 'Real case' },
  },
  team: {
    tag: { pt: 'A nossa equipa', en: 'Our team' },
    title: { pt: 'Pessoas que o acolhem, ouvem e cuidam de si.', en: 'People who welcome you, listen and care.' },
    text: {
      pt: 'Uma equipa multidisciplinar de médicos dentistas, assistentes e rececionistas — com proximidade, rigor e honestidade.',
      en: 'A multidisciplinary team of dentists, assistants and receptionists — close, rigorous and honest.',
    },
    video: { pt: 'Conheça os nossos médicos', en: 'Meet our dentists' },
  },
  reviews: {
    tag: { pt: 'Avaliações', en: 'Reviews' },
    title: { pt: 'Nota máxima, contada pelos nossos pacientes.', en: 'A perfect score, told by our patients.' },
    cta: { pt: 'Ver todas no Google', en: 'See all on Google' },
    highlights: [
      { pt: 'Atendimento em inglês', en: 'English-speaking care' },
      { pt: 'Urgências no próprio dia', en: 'Same-day emergencies' },
      { pt: 'Preços justos', en: 'Fair prices' },
    ],
  },
  tips: {
    tag: { pt: 'Dicas da Dental House', en: 'Dental House tips' },
    title: { pt: 'Saber mais sobre o seu sorriso.', en: 'Know more about your smile.' },
    follow: { pt: 'Seguir no Instagram', en: 'Follow on Instagram' },
  },
  booking: {
    tag: { pt: 'Marcação online', en: 'Online booking' },
    title: { pt: 'Marque a sua consulta em menos de um minuto.', en: 'Book your visit in under a minute.' },
    text: {
      pt: 'Escolha o tratamento, o dia e a hora. Enviamos o pedido pelo WhatsApp e a nossa receção confirma consigo.',
      en: 'Pick the treatment, day and time. Your request goes via WhatsApp and our reception will confirm with you.',
    },
    steps: [
      { pt: 'Tratamento', en: 'Treatment' },
      { pt: 'Dia', en: 'Day' },
      { pt: 'Hora', en: 'Time' },
      { pt: 'Dados', en: 'Details' },
      { pt: 'Confirmar', en: 'Confirm' },
    ],
    q1: { pt: 'Que tipo de consulta procura?', en: 'What kind of visit do you need?' },
    evaluation: { pt: 'Consulta de avaliação', en: 'Assessment visit' },
    evaluationSub: { pt: 'Não sei bem o que preciso', en: 'I am not sure what I need' },
    urgent: { pt: 'Urgência', en: 'Emergency' },
    urgentSub: { pt: 'Dor ou problema hoje', en: 'Pain or a problem today' },
    q2: { pt: 'Escolha o dia', en: 'Choose a day' },
    q3: { pt: 'Escolha a hora', en: 'Choose a time' },
    morning: { pt: 'Manhã', en: 'Morning' },
    afternoon: { pt: 'Tarde', en: 'Afternoon' },
    noSlots: { pt: 'Sem horários neste dia.', en: 'No times on this day.' },
    q4: { pt: 'Os seus dados', en: 'Your details' },
    name: { pt: 'Nome completo', en: 'Full name' },
    phone: { pt: 'Telemóvel', en: 'Mobile' },
    notes: { pt: 'Observações (opcional)', en: 'Notes (optional)' },
    firstVisit: { pt: 'É a minha primeira consulta na Dental House', en: 'This is my first visit to Dental House' },
    q5: { pt: 'Confirme o seu pedido', en: 'Confirm your request' },
    back: { pt: 'Voltar', en: 'Back' },
    next: { pt: 'Continuar', en: 'Continue' },
    send: { pt: 'Enviar pedido pelo WhatsApp', en: 'Send request via WhatsApp' },
    done: { pt: 'Pedido pronto!', en: 'Request ready!' },
    doneText: {
      pt: 'Abrimos o WhatsApp com a sua mensagem. Basta carregar em enviar — a receção confirma a marcação consigo.',
      en: 'We opened WhatsApp with your message. Just press send — reception will confirm your booking.',
    },
    again: { pt: 'Fazer nova marcação', en: 'Make another booking' },
    hint: { pt: 'O horário fica reservado após confirmação da clínica.', en: 'Your time is reserved once the clinic confirms.' },
    errName: { pt: 'Indique o seu nome', en: 'Please enter your name' },
    errPhone: { pt: 'Indique um telemóvel válido', en: 'Please enter a valid phone number' },
    summaryTreatment: { pt: 'Tratamento', en: 'Treatment' },
    summaryWhen: { pt: 'Quando', en: 'When' },
    summaryWho: { pt: 'Paciente', en: 'Patient' },
    or: { pt: 'Prefere ligar?', en: 'Prefer to call?' },
  },
  contact: {
    tag: { pt: 'Contactos', en: 'Contact' },
    title: { pt: 'Estamos no centro de Coimbra.', en: 'Right in the centre of Coimbra.' },
    address: { pt: 'Morada', en: 'Address' },
    phones: { pt: 'Telefones', en: 'Phones' },
    hours: { pt: 'Horário', en: 'Opening hours' },
    weekdays: { pt: 'Segunda a sexta', en: 'Monday to Friday' },
    thursday: { pt: 'Quinta-feira', en: 'Thursday' },
    weekend: { pt: 'Sábado e domingo', en: 'Weekends' },
    closed: { pt: 'Encerrado', en: 'Closed' },
    directions: { pt: 'Como chegar', en: 'Get directions' },
    landline: { pt: 'Chamada para a rede fixa nacional', en: 'National landline call' },
    mobile: { pt: 'Chamada para a rede móvel nacional', en: 'National mobile call' },
  },
  footer: {
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    complaints: { pt: 'Livro de Reclamações', en: 'Complaints Book' },
    privacy: { pt: 'Política de Privacidade', en: 'Privacy Policy' },
    disputes: { pt: 'Resolução de Litígios', en: 'Dispute Resolution' },
    license: { pt: 'Licença de funcionamento', en: 'Operating licence' },
  },
  wa: { pt: 'Fale connosco', en: 'Chat with us' },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (v: L) => string };
const LangCtx = createContext<Ctx>({ lang: 'pt', setLang: () => {}, t: (v) => v.pt });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const s = localStorage.getItem('dh-lang');
      if (s === 'pt' || s === 'en') return s;
    } catch {
      /* sem storage */
    }
    return 'pt';
  });
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('dh-lang', l);
    } catch {
      /* sem storage */
    }
  };
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  }, [lang]);
  return <LangCtx.Provider value={{ lang, setLang, t: (v) => v[lang] }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
export const tx = dict;

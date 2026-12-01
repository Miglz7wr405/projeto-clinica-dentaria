import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { L } from '../data/clinic';

export type Lang = 'pt' | 'en';

const dict = {
  nav: {
    clinic: { pt: 'A Clínica', en: 'The Clinic' },
    treatments: { pt: 'Tratamentos', en: 'Treatments' },
    results: { pt: 'Resultados', en: 'Results' },
    team: { pt: 'Equipa', en: 'Team' },
    contacts: { pt: 'Contactos', en: 'Contact' },
    book: { pt: 'Marcar consulta', en: 'Book a visit' },
  },
  hero: {
    eyebrow: { pt: 'Clínica de Medicina Dentária em Coimbra', en: 'Dental clinic in Coimbra, Portugal' },
    title: { pt: 'A casa do seu sorriso, há mais de 26 anos.', en: 'The home of your smile, for over 26 years.' },
    lead: {
      pt: 'Medicina dentária completa, com uma equipa especializada e tecnologia de diagnóstico digital, no centro de Coimbra.',
      en: 'Complete dental care with a specialised team and digital diagnostics, in the heart of Coimbra.',
    },
    cta: { pt: 'Marcar consulta', en: 'Book an appointment' },
    cta2: { pt: 'Conhecer a clínica', en: 'Discover the clinic' },
    years: { pt: 'Anos de experiência', en: 'Years of experience' },
    patients: { pt: 'Pacientes acompanhados', en: 'Patients cared for' },
    reviews: { pt: 'avaliações no Google', en: 'Google reviews' },
  },
  about: {
    label: { pt: 'A Clínica', en: 'The Clinic' },
    title: {
      pt: 'Fundada em 2000 por dois médicos dentistas, com uma ideia simples: cada paciente deve sentir-se em casa.',
      en: 'Founded in 2000 by two dentists with a simple idea: every patient should feel at home.',
    },
    p1: {
      pt: 'A Dra. Paula Clemente e o Dr. Rodrigo Gouveia criaram a Dental House para oferecer medicina dentária de excelência num ambiente próximo e acolhedor. Hoje, uma equipa multidisciplinar acompanha mais de 7000 pacientes.',
      en: 'Dr. Paula Clemente and Dr. Rodrigo Gouveia created Dental House to provide excellent dentistry in a warm, personal setting. Today a multidisciplinary team cares for more than 7,000 patients.',
    },
    p2: {
      pt: 'Gabinetes equipados com a tecnologia mais recente, radiologia digital feita na hora e uma sala de espera onde pode tomar um chá ou um café — com um espaço pensado para as crianças.',
      en: 'Treatment rooms with the latest technology, on-the-spot digital radiology and a lounge where you can enjoy a tea or coffee — with a dedicated space for children.',
    },
    founders: { pt: 'Fundadores', en: 'Founders' },
  },
  facts: [
    { k: { pt: 'Diagnóstico', en: 'Diagnostics' }, v: { pt: 'Raio-X digital e 3D na própria clínica', en: 'Digital & 3D X-ray on site' } },
    { k: { pt: 'Idiomas', en: 'Languages' }, v: { pt: 'Atendimento em português e inglês', en: 'Care in Portuguese and English' } },
    { k: { pt: 'Urgências', en: 'Emergencies' }, v: { pt: 'Sempre que possível, no próprio dia', en: 'Same-day whenever possible' } },
    { k: { pt: 'Registo', en: 'Registration' }, v: { pt: 'ERS E110252 · Licença 766/2011', en: 'ERS E110252 · Licence 766/2011' } },
  ],
  treatments: {
    label: { pt: 'Tratamentos', en: 'Treatments' },
    title: { pt: 'Tudo o que o seu sorriso precisa, num só lugar.', en: 'Everything your smile needs, under one roof.' },
    more: { pt: 'Saber mais', en: 'Learn more' },
    book: { pt: 'Marcar este tratamento', en: 'Book this treatment' },
    also: { pt: 'Também disponível', en: 'Also available' },
    close: { pt: 'Fechar', en: 'Close' },
  },
  feature: {
    label: { pt: 'Em destaque', en: 'Featured' },
    title: { pt: 'Higiene Oral GBT. Uma limpeza diferente de todas as outras.', en: 'GBT Oral Hygiene. A cleaning unlike any other.' },
    text: {
      pt: 'A Guided Biofilm Therapy, da suíça EMS, é a abordagem mais recente à higiene oral. Mais confortável, mais eficiente e muito menos invasiva — os nossos pacientes descrevem-na como um verdadeiro spa dentário.',
      en: 'Guided Biofilm Therapy by Swiss company EMS is the latest approach to oral hygiene. More comfortable, more efficient and far less invasive — our patients describe it as a true dental spa.',
    },
    points: [
      { pt: 'Mais confortável e menos invasiva', en: 'More comfortable, less invasive' },
      { pt: 'Trata apenas onde é necessário', en: 'Treats only where needed' },
      { pt: 'Indicada para implantes e aparelhos', en: 'Suited to implants and braces' },
    ],
  },
  gallery: {
    label: { pt: 'O espaço', en: 'The space' },
    title: { pt: 'Um espaço pensado ao detalhe, no centro de Coimbra.', en: 'A space designed to the last detail, in central Coimbra.' },
    captions: {
      reception: { pt: 'Receção', en: 'Reception' },
      room: { pt: 'Gabinete', en: 'Treatment room' },
      imaging: { pt: 'Radiologia 3D', en: '3D imaging' },
      lounge: { pt: 'Sala de espera', en: 'Lounge' },
      city: { pt: 'Coimbra', en: 'Coimbra' },
      care: { pt: 'Em consulta', en: 'In treatment' },
    },
  },
  tech: {
    label: { pt: 'Tecnologia', en: 'Technology' },
    title: { pt: 'Planeamento digital, do diagnóstico ao sorriso final.', en: 'Digital planning, from diagnosis to the final smile.' },
    items: [
      {
        t: { pt: 'Radiologia digital e 3D', en: 'Digital & 3D radiology' },
        d: { pt: 'Exames feitos na hora, na clínica, para um diagnóstico rápido, seguro e preciso.', en: 'Scans done on the spot for a fast, safe and accurate diagnosis.' },
      },
      {
        t: { pt: 'Implantes e dentes em 1 dia', en: 'Implants & teeth in 1 day' },
        d: { pt: 'Em casos selecionados, sai da clínica com dentes fixos no mesmo dia.', en: 'In selected cases, leave with fixed teeth the same day.' },
      },
      {
        t: { pt: 'Filosofia 4DH', en: '4DH Philosophy' },
        d: { pt: 'Experimenta o seu futuro sorriso na boca antes de iniciar o tratamento.', en: 'Try your future smile in your mouth before treatment starts.' },
      },
      {
        t: { pt: 'Cirurgia com PRF', en: 'Surgery with PRF' },
        d: { pt: 'Fatores de crescimento do próprio paciente para uma cicatrização mais rápida.', en: 'Your own growth factors for faster healing.' },
      },
    ],
  },
  results: {
    label: { pt: 'Resultados', en: 'Results' },
    title: { pt: 'Casos reais, tratados na Dental House.', en: 'Real cases, treated at Dental House.' },
    text: { pt: 'Arraste para comparar o antes e o depois.', en: 'Drag to compare before and after.' },
    before: { pt: 'Antes', en: 'Before' },
    after: { pt: 'Depois', en: 'After' },
    case: { pt: 'Caso', en: 'Case' },
  },
  team: {
    label: { pt: 'Equipa', en: 'Team' },
    title: { pt: 'As pessoas que cuidam do seu sorriso.', en: 'The people who care for your smile.' },
    text: {
      pt: 'Médicos dentistas, assistentes e rececionistas que o acolhem, ouvem e acompanham com proximidade, rigor e honestidade.',
      en: 'Dentists, assistants and receptionists who welcome, listen and look after you with care, rigour and honesty.',
    },
  },
  reviews: {
    label: { pt: 'Avaliações', en: 'Reviews' },
    title: { pt: 'O que dizem os nossos pacientes.', en: 'What our patients say.' },
    cta: { pt: 'Ver todas no Google', en: 'Read all on Google' },
  },
  booking: {
    label: { pt: 'Marcação online', en: 'Online booking' },
    title: { pt: 'Marque a sua consulta.', en: 'Book your appointment.' },
    text: {
      pt: 'Escolha o tratamento, o dia e a hora. O pedido segue pelo WhatsApp e a nossa receção confirma consigo.',
      en: 'Choose the treatment, day and time. Your request is sent via WhatsApp and our reception will confirm.',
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
    evaluationSub: { pt: 'Primeira visita ou não sabe o que precisa', en: 'First visit, or not sure what you need' },
    urgent: { pt: 'Urgência', en: 'Emergency' },
    urgentSub: { pt: 'Dor ou problema que não pode esperar', en: 'Pain or a problem that cannot wait' },
    q2: { pt: 'Escolha o dia', en: 'Choose a day' },
    q3: { pt: 'Escolha a hora', en: 'Choose a time' },
    morning: { pt: 'Manhã', en: 'Morning' },
    afternoon: { pt: 'Tarde', en: 'Afternoon' },
    noSlots: { pt: 'Sem horários neste dia.', en: 'No times available on this day.' },
    q4: { pt: 'Os seus dados', en: 'Your details' },
    name: { pt: 'Nome completo', en: 'Full name' },
    phone: { pt: 'Telemóvel', en: 'Mobile' },
    notes: { pt: 'Observações (opcional)', en: 'Notes (optional)' },
    firstVisit: { pt: 'É a minha primeira consulta na Dental House', en: 'This is my first visit to Dental House' },
    q5: { pt: 'Confirme o seu pedido', en: 'Confirm your request' },
    back: { pt: 'Voltar', en: 'Back' },
    next: { pt: 'Continuar', en: 'Continue' },
    send: { pt: 'Enviar pedido pelo WhatsApp', en: 'Send request via WhatsApp' },
    done: { pt: 'Pedido preparado', en: 'Request ready' },
    doneText: {
      pt: 'Abrimos o WhatsApp com a sua mensagem. Basta enviar — a receção confirma a marcação consigo.',
      en: 'WhatsApp has opened with your message. Just press send — reception will confirm your booking.',
    },
    again: { pt: 'Nova marcação', en: 'New booking' },
    hint: { pt: 'A hora fica reservada após confirmação da clínica.', en: 'Your time is reserved once the clinic confirms.' },
    errName: { pt: 'Indique o seu nome', en: 'Please enter your name' },
    errPhone: { pt: 'Indique um telemóvel válido', en: 'Please enter a valid phone number' },
    summaryTreatment: { pt: 'Tratamento', en: 'Treatment' },
    summaryWhen: { pt: 'Data e hora', en: 'Date & time' },
    summaryWho: { pt: 'Paciente', en: 'Patient' },
    edit: { pt: 'Alterar', en: 'Edit' },
    or: { pt: 'Prefere ligar?', en: 'Prefer to call?' },
  },
  contact: {
    label: { pt: 'Contactos', en: 'Contact' },
    title: { pt: 'Visite-nos no centro de Coimbra.', en: 'Visit us in central Coimbra.' },
    address: { pt: 'Morada', en: 'Address' },
    phones: { pt: 'Telefone', en: 'Phone' },
    hours: { pt: 'Horário', en: 'Opening hours' },
    weekdays: { pt: 'Segunda a sexta', en: 'Monday to Friday' },
    thursday: { pt: 'Quinta-feira', en: 'Thursday' },
    weekend: { pt: 'Sábado e domingo', en: 'Saturday & Sunday' },
    closed: { pt: 'Encerrado', en: 'Closed' },
    directions: { pt: 'Obter direções', en: 'Get directions' },
    landline: { pt: 'Chamada para a rede fixa nacional', en: 'National landline call' },
    mobile: { pt: 'Chamada para a rede móvel nacional', en: 'National mobile call' },
    openNow: { pt: 'Aberto agora', en: 'Open now' },
    closedNow: { pt: 'Fechado agora', en: 'Closed now' },
  },
  footer: {
    rights: { pt: 'Todos os direitos reservados.', en: 'All rights reserved.' },
    complaints: { pt: 'Livro de Reclamações', en: 'Complaints Book' },
    license: { pt: 'Licença de funcionamento', en: 'Operating licence' },
    tagline: { pt: 'A casa do seu sorriso, em Coimbra.', en: 'The home of your smile, in Coimbra.' },
  },
  wa: { pt: 'Fale connosco no WhatsApp', en: 'Chat with us on WhatsApp' },
  mobileBar: { pt: 'Marcação online em 1 minuto', en: 'Book online in 1 minute' },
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

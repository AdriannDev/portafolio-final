import PDFDocument from 'pdfkit';
import { education, experience, profile, publication, publishedProjects, softSkills, toolGroups } from '../data/portfolio';

/*
 * Harvard-style resume: one column, one serif, black on white, real text and no
 * photo, icons or tables, so people and applicant tracking systems read the same
 * thing. Every line comes from data/portfolio.ts; there is nothing to edit here.
 */
const page = { size: 'A4', margin: 51, width: 595.28 - 51 * 2 } as const;
const body = 10.3;
const fonts = { regular: 'Times-Roman', bold: 'Times-Bold', italic: 'Times-Italic' } as const;

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/u, '').replace(/\/$/u, '');
const phone = profile.whatsappUrl?.match(/wa\.me\/(\d{2})(\d{3})(\d{3})(\d{3})$/u);

export function renderResume(): Promise<Uint8Array<ArrayBuffer>> {
  const document = new PDFDocument({
    size: page.size,
    margin: page.margin,
    lang: 'es-PE',
    displayTitle: true,
    pdfVersion: '1.7',
    info: {
      Title: `CV · ${profile.fullName}`,
      Author: profile.fullName,
      Subject: profile.role,
      Keywords: toolGroups.flatMap(group => group.items).join(', '),
      // The date of the edition keeps two builds of the same data identical.
      CreationDate: new Date(`${publication.dateISO}T12:00:00Z`),
    },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Uint8Array<ArrayBuffer>>((resolve, reject) => {
    document.on('data', (chunk: Buffer) => chunks.push(chunk));
    document.on('end', () => resolve(new Uint8Array(Buffer.concat(chunks))));
    document.on('error', reject);
  });
  const left = page.margin;
  const text = (font: keyof typeof fonts, size: number = body) => document.font(fonts[font]).fontSize(size).fillColor('#000');
  const space = (points: number) => { document.y += points; };
  const keepTogether = (height: number) => {
    if (document.y + height > document.page.height - page.margin) document.addPage();
  };

  function section(title: string) {
    keepTogether(70);
    space(9);
    text('bold', 11.5).text(title.toLocaleUpperCase('es'), left, document.y, { characterSpacing: .4 });
    document.moveTo(left, document.y + 1).lineTo(left + page.width, document.y + 1).lineWidth(.7).stroke('#000');
    space(6);
  }

  /** Bold title on the left, date or link on the right, as in the Harvard template. */
  function entry(title: string, aside?: { text: string; link?: string }, subtitle?: string) {
    keepTogether(48);
    const top = document.y;
    text('bold', 10.8).text(title, left, top, { width: page.width * .66 });
    const next = document.y;
    if (aside) text('regular').text(aside.text, left + page.width * .66, top + .4, { width: page.width * .34, align: 'right', link: aside.link });
    document.y = Math.max(next, document.y);
    if (subtitle) text('italic').text(subtitle, left, document.y, { width: page.width });
    space(1.5);
  }

  function bullets(items: string[]) {
    for (const item of items) {
      keepTogether(26);
      const top = document.y;
      text('regular').text('•', left + 4, top, { width: 10, lineBreak: false });
      text('regular').text(item, left + 16, top, { width: page.width - 16, lineGap: .8 });
      space(1);
    }
  }

  const labelled = (label: string, value: string) => {
    text('bold').text(`${label}: `, left, document.y, { width: page.width, continued: true, lineGap: 1.2 });
    text('regular').text(value, { width: page.width, lineGap: 1.2 });
  };

  text('bold', 20).text(profile.fullName, left, page.margin, { width: page.width, align: 'center' });
  space(1);
  text('regular', 12).text(profile.role, left, document.y, { width: page.width, align: 'center' });
  space(4);
  const contact = [
    { text: profile.location },
    phone && { text: `+${phone.slice(1).join(' ')}`, link: `tel:+${phone.slice(1).join('')}` },
    profile.email && { text: profile.email, link: `mailto:${profile.email}` },
    profile.linkedinUrl && { text: bare(profile.linkedinUrl), link: profile.linkedinUrl },
    profile.githubUrl && { text: bare(profile.githubUrl), link: profile.githubUrl },
  ].filter(item => !!item) as { text: string; link?: string }[];
  // Each piece keeps its own link; the row is centred by measuring it first.
  text('regular', 9.6);
  const separator = '  |  ';
  let x = left + (page.width - document.widthOfString(contact.map(item => item.text).join(separator))) / 2;
  const row = document.y;
  contact.forEach((item, index) => {
    const label = index ? separator + item.text : item.text;
    const width = document.widthOfString(label);
    document.text(label, x, row, { lineBreak: false });
    if (item.link) {
      const own = document.widthOfString(item.text);
      document.link(x + width - own, row, own, 11, item.link);
    }
    x += width;
  });
  document.x = left;
  document.y = row + 13;

  section('Perfil');
  text('regular').text(`${profile.introduction} ${profile.supportingText}`, left, document.y, { width: page.width, lineGap: 1.2 });

  section('Experiencia');
  experience.forEach((job, index) => {
    if (index) space(5);
    entry(job.title, { text: job.period }, job.organization);
    bullets(job.entries);
  });

  section('Proyectos');
  publishedProjects.forEach((project, index) => {
    if (index) space(5);
    const link = project.siteUrl ?? project.demoUrl;
    entry(project.title, link ? { text: bare(link), link } : undefined, `${project.category}. ${project.technologies.join(', ')}`);
    bullets(project.highlights ?? [project.summary]);
  });

  section('Formación');
  entry(education.institution, { text: education.period }, `${education.program}. ${education.status}`);

  section('Habilidades');
  toolGroups.forEach(group => labelled(group.title, group.items.join(', ')));
  labelled('Soft skills', softSkills.join(', '));

  document.end();
  return done;
}

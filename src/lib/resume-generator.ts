import { jsPDF } from 'jspdf';
import type { Locale } from '@/lib/i18n-types';
import { EDUCATION, EXPERIENCES, PROFILE, TOOLKIT_LAYERS } from '@/content/profile';
import projectsRaw from '@/content/projects.json';

export interface ResumeEntry {
  title: string;
  subtitle?: string;
  meta?: string;
  bullets?: string[];
  text?: string;
}

export interface ResumeSection {
  heading: string;
  entries: ResumeEntry[];
}

export function buildResumeSections(locale: Locale): {
  header: {
    name: string;
    title: string;
    contactLine: string;
    linksLine: string;
  };
  sections: ResumeSection[];
} {
  const isId = locale === 'id';

  const topProjects = projectsRaw.projects.slice(0, 6).map((p) => ({
    title: p.name,
    meta: p.metric[locale],
    text: `${p.result[locale]} [${p.stack.join(', ')}]`,
  }));

  return {
    header: {
      name: PROFILE.name,
      title: PROFILE.title[locale],
      contactLine: `${PROFILE.email}  |  ${PROFILE.phone}  |  ${PROFILE.location}`,
      linksLine: `${PROFILE.website}  |  ${PROFILE.github}  |  ${PROFILE.linkedin}  |  ${PROFILE.studioUrl}`,
    },
    sections: [
      {
        heading: isId ? 'RINGKASAN' : 'SUMMARY',
        entries: [{ title: '', text: PROFILE.about[locale] }],
      },
      {
        heading: isId ? 'PENGALAMAN KERJA' : 'WORK EXPERIENCE',
        entries: EXPERIENCES.map((exp) => ({
          title: exp.role[locale],
          subtitle: `${exp.company}, ${exp.location}`,
          meta: exp.period[locale],
          bullets: exp.deliverables[locale],
        })),
      },
      {
        heading: isId ? 'KEAHLIAN TEKNIS' : 'TECHNICAL TOOLKIT',
        entries: TOOLKIT_LAYERS.map((layer) => ({
          title: layer.group,
          text: layer.items.join(', '),
        })),
      },
      {
        heading: isId ? 'PENDIDIKAN' : 'EDUCATION',
        entries: EDUCATION.map((edu) => ({
          title: edu.degree[locale],
          subtitle: edu.school,
          meta: edu.period,
          text: edu.focus[locale],
        })),
      },
      {
        heading: isId ? 'PROYEK TERPILIH' : 'SELECTED PROJECTS',
        entries: topProjects,
      },
    ],
  };
}

export async function generateResumePDF(
  locale: Locale,
  setLoading: (loading: boolean) => void
): Promise<void> {
  setLoading(true);
  try {
    const { header, sections } = buildResumeSections(locale);
    const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const marginX = 16;
    const contentW = pageW - marginX * 2;
    let y = 18;

    const ensureSpace = (neededMm: number) => {
      if (y + neededMm > pageH - 16) {
        pdf.addPage();
        y = 18;
      }
    };

    // Header block
    pdf.setTextColor(17, 17, 22);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(20);
    pdf.text(header.name.toUpperCase(), marginX, y);
    y += 6.5;

    pdf.setTextColor(78, 59, 201);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10.5);
    pdf.text(header.title, marginX, y);
    y += 5;

    pdf.setTextColor(87, 90, 107);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.text(header.contactLine, marginX, y);
    y += 4;
    pdf.text(header.linksLine, marginX, y);
    y += 4;

    pdf.setDrawColor(17, 17, 22);
    pdf.setLineWidth(0.5);
    pdf.line(marginX, y, pageW - marginX, y);
    y += 7;

    for (const section of sections) {
      ensureSpace(14);
      pdf.setTextColor(78, 59, 201);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(9.5);
      pdf.text(section.heading, marginX, y);
      y += 2;

      pdf.setDrawColor(208, 210, 220);
      pdf.setLineWidth(0.25);
      pdf.line(marginX, y, pageW - marginX, y);
      y += 4.5;

      for (const entry of section.entries) {
        if (entry.title) {
          ensureSpace(10);
          pdf.setTextColor(17, 17, 22);
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(9.5);
          pdf.text(entry.title, marginX, y);

          if (entry.meta) {
            pdf.setTextColor(87, 90, 107);
            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(8.5);
            pdf.text(entry.meta, pageW - marginX, y, { align: 'right' });
          }
          y += 4.2;
        }

        if (entry.subtitle) {
          pdf.setTextColor(87, 90, 107);
          pdf.setFont('helvetica', 'bold');
          pdf.setFontSize(8.5);
          pdf.text(entry.subtitle, marginX, y);
          y += 4.2;
        }

        if (entry.text) {
          pdf.setTextColor(35, 38, 44);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.8);
          const wrapped = pdf.splitTextToSize(entry.text, contentW) as string[];
          ensureSpace(wrapped.length * 4 + 2);
          pdf.text(wrapped, marginX, y);
          y += wrapped.length * 4 + 1.5;
        }

        if (entry.bullets?.length) {
          pdf.setTextColor(35, 38, 44);
          pdf.setFont('helvetica', 'normal');
          pdf.setFontSize(8.6);
          for (const bullet of entry.bullets) {
            const wrapped = pdf.splitTextToSize(`- ${bullet}`, contentW - 3) as string[];
            ensureSpace(wrapped.length * 3.9 + 1);
            pdf.text(wrapped, marginX + 2, y);
            y += wrapped.length * 3.9 + 0.8;
          }
          y += 1.5;
        }
      }
      y += 3;
    }

    const filename = `Zulfan_Nurrahman_Resume_${locale.toUpperCase()}.pdf`;
    pdf.save(filename);
  } finally {
    setLoading(false);
  }
}

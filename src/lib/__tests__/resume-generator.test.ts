import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { jsPDF as JsPDFType } from 'jspdf';
import {
  buildResumeSections,
  generateResumePDF,
  sanitizePdfText,
} from '@/lib/resume-generator';

const saveMock = vi.fn();
let lastPdfInstance: JsPDFType | null = null;

vi.mock('jspdf', async (importOriginal) => {
  const actual = await importOriginal<typeof import('jspdf')>();
  function MockJsPDF(...args: ConstructorParameters<typeof actual.jsPDF>) {
    const instance = new actual.jsPDF(...args);
    instance.save = saveMock as unknown as typeof instance.save;
    lastPdfInstance = instance;
    return instance;
  }
  return { ...actual, jsPDF: MockJsPDF };
});

describe('Vector Resume Data Builder & PDF Generator', () => {
  beforeEach(() => {
    saveMock.mockReset();
    lastPdfInstance = null;
  });

  it('includes updated info@juleprod.cloud contact email and portfolio URLs', () => {
    const en = buildResumeSections('en');
    expect(en.header.name).toBe('Zulfan Nurrahman');
    expect(en.header.contactLine).toContain('info@juleprod.cloud');
    expect(en.header.contactLine).toContain('+62 812 2217 9661');
    expect(en.header.linksLine).toContain('juleskuy.cloud');
    expect(en.header.linksLine).toContain('juleprod.cloud');
    expect(en.header.linksLine).toContain('github.com/juleskuy');
  });

  it('produces localized section headings and preserves all entries for EN and ID', () => {
    const en = buildResumeSections('en');
    const id = buildResumeSections('id');

    expect(en.sections.map((s) => s.heading)).toEqual([
      'SUMMARY',
      'WORK EXPERIENCE',
      'TECHNICAL TOOLKIT',
      'EDUCATION',
      'SELECTED PROJECTS',
    ]);
    expect(id.sections.map((s) => s.heading)).toEqual([
      'RINGKASAN',
      'PENGALAMAN KERJA',
      'KEAHLIAN TEKNIS',
      'PENDIDIKAN',
      'PROYEK TERPILIH',
    ]);

    expect(en.sections.find((s) => s.heading === 'SUMMARY')?.entries).toHaveLength(1);
    expect(id.sections.find((s) => s.heading === 'RINGKASAN')?.entries).toHaveLength(1);

    expect(en.sections.find((s) => s.heading === 'WORK EXPERIENCE')?.entries).toHaveLength(5);
    expect(id.sections.find((s) => s.heading === 'PENGALAMAN KERJA')?.entries).toHaveLength(5);

    expect(en.sections.find((s) => s.heading === 'TECHNICAL TOOLKIT')?.entries).toHaveLength(4);
    expect(id.sections.find((s) => s.heading === 'KEAHLIAN TEKNIS')?.entries).toHaveLength(4);

    expect(en.sections.find((s) => s.heading === 'EDUCATION')?.entries).toHaveLength(2);
    expect(id.sections.find((s) => s.heading === 'PENDIDIKAN')?.entries).toHaveLength(2);

    expect(en.sections.find((s) => s.heading === 'SELECTED PROJECTS')?.entries).toHaveLength(6);
    expect(id.sections.find((s) => s.heading === 'PROYEK TERPILIH')?.entries).toHaveLength(6);
  });

  it('sanitizes non-WinAnsi characters for clean Helvetica Type1 PDF streams', () => {
    expect(sanitizePdfText('3.2s → 1.1s ← 5s • Jan 2026 – Present — Rensa ID’s “CMS” … 🚀')).toBe(
      '3.2s -> 1.1s <- 5s - Jan 2026 - Present - Rensa ID\'s "CMS" ... '
    );
  });

  it('emits clean ASCII/WinAnsi jsPDF output without garbled U+2192 bytes and resets loading state', async () => {
    const states: boolean[] = [];

    await generateResumePDF('en', (loading) => states.push(loading));
    expect(saveMock).toHaveBeenCalledWith('Zulfan_Nurrahman_Resume_EN.pdf');
    expect(states).toEqual([true, false]);
    expect(lastPdfInstance).not.toBeNull();

    const enOutput = lastPdfInstance!.output();
    expect(enOutput).toContain('info@juleprod.cloud');
    expect(enOutput).toContain('Jan 2026 - Present');
    expect(enOutput).toContain('SINTA 1-6');
    expect(enOutput).toContain('Passly');
    expect(enOutput).not.toContain('!\x92');
    expect(enOutput).not.toContain('\x21\x92');
    for (const line of enOutput.split('\n').filter((l) => l.endsWith('Tj'))) {
      expect(line).not.toContain('\x00');
    }

    const idStates: boolean[] = [];
    await generateResumePDF('id', (loading) => idStates.push(loading));
    expect(saveMock).toHaveBeenCalledWith('Zulfan_Nurrahman_Resume_ID.pdf');
    expect(idStates).toEqual([true, false]);
    const idOutput = lastPdfInstance!.output();
    expect(idOutput).toContain('Jan 2026 - Sekarang');
    expect(idOutput).toContain('SINTA 1-6');
    expect(idOutput).toContain('Passly');
    for (const line of idOutput.split('\n').filter((l) => l.endsWith('Tj'))) {
      expect(line).not.toContain('\x00');
    }

    saveMock.mockImplementationOnce(() => {
      throw new Error('save failed');
    });
    const errorStates: boolean[] = [];
    await expect(generateResumePDF('id', (loading) => errorStates.push(loading))).rejects.toThrow(
      'save failed'
    );
    expect(errorStates).toEqual([true, false]);
  });
});

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { buildResumeSections, generateResumePDF } from '@/lib/resume-generator';

const saveMock = vi.fn();

vi.mock('jspdf', async (importOriginal) => {
  const actual = await importOriginal<typeof import('jspdf')>();
  function MockJsPDF(...args: ConstructorParameters<typeof actual.jsPDF>) {
    const instance = new actual.jsPDF(...args);
    instance.save = saveMock as unknown as typeof instance.save;
    return instance;
  }
  return { ...actual, jsPDF: MockJsPDF };
});

describe('Vector Resume Data Builder', () => {
  beforeEach(() => {
    saveMock.mockReset();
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

  it('produces localized section headings and preserves all 5 experiences and 2 education entries', () => {
    const en = buildResumeSections('en');
    const id = buildResumeSections('id');

    const enExp = en.sections.find((s) => s.heading === 'WORK EXPERIENCE');
    const idExp = id.sections.find((s) => s.heading === 'PENGALAMAN KERJA');
    expect(enExp?.entries).toHaveLength(5);
    expect(idExp?.entries).toHaveLength(5);

    const enEdu = en.sections.find((s) => s.heading === 'EDUCATION');
    expect(enEdu?.entries).toHaveLength(2);

    const enSkills = en.sections.find((s) => s.heading === 'TECHNICAL TOOLKIT');
    expect(enSkills?.entries).toHaveLength(4);
  });

  it('generates an A4 vector PDF and resets loading state on success and error', async () => {
    const states: boolean[] = [];

    await generateResumePDF('en', (loading) => states.push(loading));
    expect(saveMock).toHaveBeenCalledWith('Zulfan_Nurrahman_Resume_EN.pdf');
    expect(states).toEqual([true, false]);

    saveMock.mockImplementationOnce(() => {
      throw new Error('save failed');
    });
    const errorStates: boolean[] = [];
    await expect(generateResumePDF('id', (loading) => errorStates.push(loading))).rejects.toThrow('save failed');
    expect(errorStates).toEqual([true, false]);
  });
});

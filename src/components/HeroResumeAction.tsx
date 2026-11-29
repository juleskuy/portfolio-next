'use client';

import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import { generateResumePDF } from '@/lib/resume-generator';
import { DiscordIcon } from './Icons';
import { OdometerText } from './OdometerText';
import { SplitConnectorButton } from './SplitConnectorButton';
import { openProfileReadme } from './ProfileReadmeModal';

export function HeroResumeAction({
  locale,
  copy,
  centered = true,
}: {
  locale: Locale;
  copy: Messages['hero'];
  centered?: boolean;
}) {
  const [downloading, setDownloading] = useState(false);

  const label = downloading ? copy.generatingCv : copy.downloadCv;
  const parts = label.split(' ');
  const leftText = parts[0] || (locale === 'id' ? 'Unduh' : 'Download');
  const rightText = parts.slice(1).join(' ') || 'CV';

  const socials = [
    { icon: Github, href: PROFILE.github, label: 'GitHub' },
    { icon: Linkedin, href: PROFILE.linkedin, label: 'LinkedIn' },
    { icon: Instagram, href: PROFILE.instagram, label: 'Instagram' },
    { icon: DiscordIcon, href: PROFILE.discord, label: 'Discord' },
    { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
  ];

  return (
    <div className="mt-[28px] space-y-[20px]">
      <div className={`flex flex-wrap items-center gap-[8px] ${centered ? 'justify-center' : ''}`}>
        <SplitConnectorButton
          type="button"
          onClick={() => void generateResumePDF(locale, setDownloading)}
          disabled={downloading}
          leftText={leftText}
          rightText={rightText}
          variant="dark"
          pulseDot
        />
        <button
          type="button"
          aria-label={copy.quickBio}
          onClick={() => openProfileReadme()}
          className="odometer-trigger inline-flex h-[48px] cursor-pointer items-center justify-center rounded-[8px] bg-[#d8dae3] px-[20px] font-mono text-body-10 text-[#111116] uppercase transition-colors hover:bg-white lg:px-[24px]"
        >
          <OdometerText text={copy.quickBio} />
        </button>
      </div>

      <div className={`flex flex-wrap items-center gap-[8px] ${centered ? 'justify-center' : ''}`}>
        {socials.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={item.label}
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[6px] border border-[#111116]/15 bg-white text-[#111116] transition-colors hover:border-[#4e3bc9] hover:text-[#4e3bc9]"
          >
            <item.icon className="h-[16px] w-[16px]" aria-hidden="true" />
          </a>
        ))}
        <a
          href={PROFILE.studioUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-[4px] font-mono text-ui text-[#4e3bc9] uppercase underline decoration-dashed underline-offset-4 hover:text-[#111116]"
        >
          {copy.studioLink} ↗
        </a>
      </div>
    </div>
  );
}

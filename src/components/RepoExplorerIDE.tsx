'use client';

import { useState, useEffect, useMemo, useRef, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FileCode2,
  Folder,
  FolderOpen,
  GitBranch,
  Search,
  Terminal as TerminalIcon,
  X,
} from 'lucide-react';
import type { Locale, Messages } from '@/lib/i18n-types';
import { PROFILE } from '@/content/profile';
import {
  REPO_SNAPSHOTS,
  type RepoEditionId,
  type RepoFileNode,
} from '@/content/repo-snapshots';
import { STUDIO_URL } from '@/lib/request-security';
import { generateResumePDF } from '@/lib/resume-generator';
import { playBiosPostBeep, unlockBiosAudio } from '@/lib/bios-audio';
import { Bios404Screen } from './Bios404Screen';
import { CheckerFrame } from './CheckerFrame';
import { RepoScrollScaleStage, SplitLineReveal } from './ScrollChoreography';

interface TerminalLine {
  id: string;
  kind: 'cmd' | 'out' | 'warn';
  text: string;
}

const BLOCK_GLYPHS = ['·', '░', '▒', '▓', '█'] as const;
const SHELL_COMMANDS = [
  'help',
  'ls',
  'cd',
  'tree',
  'cat',
  'open',
  'grep',
  'git',
  'history',
  'pwd',
  'whoami',
  'echo',
  'clear',
  'cv',
  'stack',
  'projects',
  'socials',
  'juleprod',
] as const;

const COMMAND_ALIASES: Record<string, string> = {
  ll: 'ls',
  cls: 'clear',
  resume: 'cv',
};

const PANIC_DELETE_LINES = [
  "removed '/bin/bash'",
  "removed '/bin/ls'",
  "removed '/boot/vmlinuz-6.8.0-jule'",
  "removed '/etc/passwd'",
  "removed '/usr/bin/node'",
  "removed '/usr/bin/git'",
  "removed '/home/juleskuy/.bashrc'",
  "rm: cannot remove '/proc/1/exe': Operation not permitted",
  'bash: /bin/bash: No such file or directory',
  '[ 1234.882043] EXT4-fs error (device sda1): deleted inode referenced',
  '[ 1235.014773] systemd[1]: Failed to execute /sbin/init, giving up',
];

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function suggestCommand(input: string): string | null {
  let best: string | null = null;
  let bestDist = Infinity;
  for (const cmd of SHELL_COMMANDS) {
    const d = levenshtein(input, cmd);
    if (d < bestDist) {
      bestDist = d;
      best = cmd;
    }
  }
  return best && bestDist <= 2 ? best : null;
}

function isRmRfRoot(raw: string): boolean {
  const parts = raw.trim().replace(/^sudo\s+/i, '').split(/\s+/).filter(Boolean);
  if (parts[0] !== 'rm') return false;
  let recursive = false;
  let force = false;
  let noPreserve = false;
  const targets: string[] = [];
  for (const tok of parts.slice(1)) {
    if (tok === '--no-preserve-root') noPreserve = true;
    else if (tok === '--recursive') recursive = true;
    else if (tok === '--force') force = true;
    else if (tok.startsWith('--')) continue;
    else if (tok.startsWith('-')) {
      recursive = recursive || /[rR]/.test(tok);
      force = force || tok.includes('f');
    } else {
      targets.push(tok);
    }
  }
  return Boolean(recursive && force) && (targets.length === 0 || targets.some((t) => t === '/' || t === '/*') || noPreserve);
}

function buildCommitHistogram(weeks: number[], headerLine: string): string {
  const recent = weeks.slice(-26);
  const peak = Math.max(0, ...recent);
  const cols = recent.map((val) => {
    if (val <= 0 || peak <= 0) return { h: 0, ch: BLOCK_GLYPHS[0] };
    const ratio = val / peak;
    const h = Math.max(1, Math.round(ratio * 7));
    const ch =
      ratio > 0.75
        ? BLOCK_GLYPHS[4]
        : ratio > 0.5
          ? BLOCK_GLYPHS[3]
          : ratio > 0.25
            ? BLOCK_GLYPHS[2]
            : BLOCK_GLYPHS[1];
    return { h, ch };
  });
  const rows: string[] = [];
  for (let row = 7; row >= 1; row--) {
    rows.push(cols.map((c) => (c.h >= row ? c.ch : BLOCK_GLYPHS[0])).join(''));
  }
  return [
    headerLine,
    '',
    ...rows,
    '',
    `less ${BLOCK_GLYPHS.join('')} more   (last ${recent.length} weeks)`,
  ].join('\n');
}

function renderHighlightedLine(line: string) {
  const trimmed = line.trim();
  if (trimmed.startsWith('//') || trimmed.startsWith('#') || trimmed.startsWith('--') || trimmed.startsWith('*')) {
    return <span className="italic text-white/30">{line || ' '}</span>;
  }

  const tokens = line.split(/(\b(?:import|export|from|const|let|var|return|async|await|function|interface|type|class|public|if|else|for|new|as|CREATE|INDEX|ON|use)\b|'[^']*'|"[^"]*"|`[^`]*`|\b\d+(?:\.\d+)?\b)/g);

  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (/^['"`]/.test(tok) || /^\d+(?:\.\d+)?$/.test(tok)) {
          return (
            <span key={i} className="text-[#a5b4fc]">
              {tok}
            </span>
          );
        }
        if (
          /^(import|export|from|const|let|var|return|async|await|function|interface|type|class|public|if|else|for|new|as|CREATE|INDEX|ON|use)$/.test(
            tok
          )
        ) {
          return (
            <span key={i} className="text-[#9fb6d6]">
              {tok}
            </span>
          );
        }
        return (
          <span key={i} className="text-white/85">
            {tok}
          </span>
        );
      })}
    </>
  );
}

function buildAllDirs(allFiles: RepoFileNode[]): Set<string> {
  const set = new Set<string>(['']);
  for (const f of allFiles) {
    const parts = f.path.split('/');
    for (let i = 1; i < parts.length; i++) {
      set.add(parts.slice(0, i).join('/'));
    }
  }
  return set;
}

function listRepoDirectory(
  segments: string[],
  allFiles: RepoFileNode[]
): Array<{ name: string; type: 'dir' | 'file'; path: string }> {
  const prefix = segments.length ? `${segments.join('/')}/` : '';
  const entries = new Map<string, { name: string; type: 'dir' | 'file'; path: string }>();

  for (const f of allFiles) {
    if (!f.path.startsWith(prefix)) continue;
    const rest = f.path.slice(prefix.length);
    const slash = rest.indexOf('/');
    if (slash === -1) {
      entries.set(rest, { name: rest, type: 'file', path: f.path });
    } else {
      const dirName = rest.slice(0, slash);
      const dirPath = prefix + dirName;
      if (!entries.has(dirName)) {
        entries.set(dirName, { name: dirName, type: 'dir', path: dirPath });
      }
    }
  }
  return [...entries.values()].sort((a, b) =>
    a.type === b.type ? a.name.localeCompare(b.name) : a.type === 'dir' ? -1 : 1
  );
}

function resolveRepoPath(
  raw: string,
  baseSegments: string[],
  allFiles: RepoFileNode[],
  allDirs: Set<string>
):
  | { type: 'dir'; segments: string[] }
  | { type: 'file'; segments: string[]; file: RepoFileNode }
  | { type: 'error'; message: string } {
  const cleaned = raw.trim();
  if (!cleaned || cleaned === '~' || cleaned === '/') {
    return { type: 'dir', segments: [] };
  }
  const isAbs = cleaned.startsWith('~/') || cleaned.startsWith('/');
  const segs = isAbs ? [] : [...baseSegments];
  const parts = (isAbs ? cleaned.replace(/^~?\//, '') : cleaned).split('/').filter(Boolean);

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part === '.') continue;
    if (part === '..') {
      segs.pop();
      continue;
    }
    const candidatePath = [...segs, part].join('/');
    const exactFile = allFiles.find((f) => f.path.toLowerCase() === candidatePath.toLowerCase());
    if (exactFile) {
      if (i < parts.length - 1) {
        return { type: 'error', message: `${part}: Not a directory` };
      }
      return { type: 'file', segments: exactFile.path.split('/'), file: exactFile };
    }
    if (allDirs.has(candidatePath)) {
      segs.push(part);
      continue;
    }
    const matchedDir = [...allDirs].find((d) => d.toLowerCase() === candidatePath.toLowerCase());
    if (matchedDir) {
      segs.splice(0, segs.length, ...matchedDir.split('/').filter(Boolean));
      continue;
    }
    return { type: 'error', message: `${raw}: No such file or directory` };
  }
  return { type: 'dir', segments: segs };
}

export function completeShellPath(
  rawInput: string,
  cwdSegments: string[],
  allFiles: RepoFileNode[],
  allDirs?: Set<string>
): string | null {
  const trimmedStart = rawInput.trimStart();
  if (!trimmedStart) return null;

  const parts = trimmedStart.split(/\s+/);
  if (parts.length <= 1) {
    const frag = (parts[0] ?? '').toLowerCase();
    const matches = SHELL_COMMANDS.filter((c) => c.startsWith(frag));
    if (matches.length === 1) return `${matches[0]} `;
    return null;
  }

  const arg = parts[parts.length - 1] ?? '';
  const prefixBeforeArg = rawInput.slice(0, rawInput.length - arg.length);
  const lastSlash = arg.lastIndexOf('/');
  const dirPart = lastSlash === -1 ? '' : arg.slice(0, lastSlash + 1);
  const frag = lastSlash === -1 ? arg : arg.slice(lastSlash + 1);

  const dirs = allDirs ?? buildAllDirs(allFiles);
  let targetSegments = cwdSegments;
  if (dirPart) {
    const res = resolveRepoPath(dirPart, cwdSegments, allFiles, dirs);
    if (res.type !== 'dir') return null;
    targetSegments = res.segments;
  }

  const entries = listRepoDirectory(targetSegments, allFiles);
  const matches = entries.filter((entry) =>
    entry.name.toLowerCase().startsWith(frag.toLowerCase())
  );
  if (matches.length === 0) return null;

  if (matches.length === 1) {
    const match = matches[0];
    return `${prefixBeforeArg}${dirPart}${match.name}${match.type === 'dir' ? '/' : ''}`;
  }

  let lcp = matches[0].name;
  for (let i = 1; i < matches.length; i++) {
    const name = matches[i].name;
    let j = 0;
    while (j < lcp.length && j < name.length && lcp[j].toLowerCase() === name[j].toLowerCase()) {
      j++;
    }
    lcp = lcp.slice(0, j);
  }
  if (lcp.length > frag.length) {
    return `${prefixBeforeArg}${dirPart}${lcp}`;
  }
  return null;
}

export function RepoExplorerIDE({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Messages['repo'];
}) {
  const [edition, setEdition] = useState<RepoEditionId>('portfolio-dossier');
  const snapshot = REPO_SNAPSHOTS[edition];
  const allFiles = snapshot.files;

  const [selectedPath, setSelectedPath] = useState<string>(snapshot.files[0].path);
  const [terminalOpen, setTerminalOpen] = useState(true);
  const [mobileFilesOpen, setMobileFilesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIdx, setActiveSearchIdx] = useState(0);

  const [cwdSegments, setCwdSegments] = useState<string[]>([]);
  const [terminalInput, setTerminalInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number | null>(null);
  const [confirmSelfDestruct, setConfirmSelfDestruct] = useState(false);
  const [selfDestructing, setSelfDestructing] = useState(false);
  const [crashed, setCrashed] = useState(false);

  const [sidebarWidth, setSidebarWidth] = useState(248);
  const [terminalHeight, setTerminalHeight] = useState(208);
  const [terminalHistory, setTerminalHistory] = useState<TerminalLine[]>([
    {
      id: 'init-1',
      kind: 'out',
      text: 'juleskuy interactive shell — try: help, ls, tree, cat, cv, stack, projects, socials, juleprod, git',
    },
  ]);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const previousSearchFocusRef = useRef<HTMLElement | null>(null);
  const wasSearchOpenRef = useRef(false);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const codeScrollRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLButtonElement>(null);
  const minimapDragRef = useRef(false);
  const [minimapThumb, setMinimapThumb] = useState({ topPct: 0, heightPct: 35 });
  const dragModeRef = useRef<'sidebar' | 'terminal' | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, w: 248, h: 208 });
  const panicTimersRef = useRef<number[]>([]);

  const activeFile = allFiles.find((f) => f.path === selectedPath) || allFiles[0];

  useEffect(() => {
    return () => {
      panicTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (terminalScrollRef.current) {
      terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const allDirs = useMemo(() => buildAllDirs(allFiles), [allFiles]);

  function listDirectory(segments: string[]): Array<{ name: string; type: 'dir' | 'file'; path: string }> {
    return listRepoDirectory(segments, allFiles);
  }

  function resolvePath(
    raw: string,
    baseSegments: string[]
  ):
    | { type: 'dir'; segments: string[] }
    | { type: 'file'; segments: string[]; file: RepoFileNode }
    | { type: 'error'; message: string } {
    return resolveRepoPath(raw, baseSegments, allFiles, allDirs);
  }

  const groupedFolders = useMemo(() => {
    const folders = new Map<string, RepoFileNode[]>();
    for (const file of allFiles) {
      const parts = file.path.split('/');
      const folder = parts.length > 1 ? parts.slice(0, -1).join('/') : '/';
      const list = folders.get(folder) || [];
      list.push(file);
      folders.set(folder, list);
    }
    return [...folders.entries()];
  }, [allFiles]);

  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allFiles;
    return allFiles.filter(
      (f) => f.path.toLowerCase().includes(q) || f.name.toLowerCase().includes(q)
    );
  }, [allFiles, searchQuery]);

  function switchEdition(next: RepoEditionId) {
    setEdition(next);
    setSelectedPath(REPO_SNAPSHOTS[next].files[0].path);
    setCwdSegments([]);
    setConfirmSelfDestruct(false);
    setSearchQuery('');
    setActiveSearchIdx(0);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!searchOpen && document.querySelector('[aria-modal="true"]')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        if (searchOpen) return;
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      } else if (e.key === 'Tab' && searchOpen && searchDialogRef.current) {
        const focusables = Array.from(
          searchDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !searchDialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !searchDialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragModeRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (dragModeRef.current === 'sidebar') {
        setSidebarWidth(Math.min(380, Math.max(180, dragStartRef.current.w + dx)));
      }
      if (dragModeRef.current === 'terminal') {
        setTerminalHeight(Math.min(360, Math.max(116, dragStartRef.current.h - dy)));
      }
    };
    const onPointerUp = () => {
      dragModeRef.current = null;
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (searchOpen && !wasSearchOpenRef.current) {
      wasSearchOpenRef.current = true;
      previousSearchFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const raf = requestAnimationFrame(() => {
        setActiveSearchIdx(0);
        searchInputRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }

    if (!searchOpen && wasSearchOpenRef.current) {
      wasSearchOpenRef.current = false;
      const prev = previousSearchFocusRef.current;
      previousSearchFocusRef.current = null;
      if (prev?.isConnected) {
        prev.focus();
      }
    }
  }, [searchOpen]);

  const promptPrefix = confirmSelfDestruct
    ? 'are you sure? [y/N]'
    : cwdSegments.length === 0
      ? `~/${snapshot.repoName} >`
      : `~/${snapshot.repoName}/${cwdSegments.join('/')} >`;

  function appendLine(
    prefix: string,
    cmd: string,
    output: string,
    kind: 'out' | 'warn' = 'out'
  ) {
    setTerminalOpen(true);
    setTerminalHistory((prev) => [
      ...prev.slice(-40),
      ...(cmd !== '' ? [{ id: `${Date.now()}-${Math.random()}-c`, kind: 'cmd' as const, text: `${prefix} ${cmd}` }] : []),
      ...(output ? [{ id: `${Date.now()}-${Math.random()}-o`, kind, text: output }] : []),
    ]);
  }

  function triggerKernelPanic() {
    setSelfDestructing(true);
    unlockBiosAudio();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      appendLine('', '', PANIC_DELETE_LINES.join('\n'), 'warn');
      playBiosPostBeep();
      setSelfDestructing(false);
      setCrashed(true);
      return;
    }

    panicTimersRef.current.forEach((id) => window.clearTimeout(id));
    panicTimersRef.current = [];
    PANIC_DELETE_LINES.forEach((line, idx) => {
      const tid = window.setTimeout(() => {
        setTerminalHistory((prev) => [
          ...prev.slice(-48),
          {
            id: `panic-${idx}-${Date.now()}`,
            kind: idx >= 7 ? 'warn' : 'out',
            text: line,
          },
        ]);
      }, idx * 85);
      panicTimersRef.current.push(tid);
    });
    const crashTid = window.setTimeout(() => {
      playBiosPostBeep();
      setSelfDestructing(false);
      setCrashed(true);
    }, PANIC_DELETE_LINES.length * 85 + 240);
    panicTimersRef.current.push(crashTid);
  }

  function runVirtualCommand(raw: string) {
    unlockBiosAudio();
    const trimmed = raw.trim();

    if (confirmSelfDestruct) {
      const ans = trimmed.toLowerCase();
      setConfirmSelfDestruct(false);
      if (ans === 'y' || ans === 'yes') {
        appendLine('are you sure? [y/N]', trimmed || 'y', '');
        triggerKernelPanic();
      } else {
        appendLine('are you sure? [y/N]', trimmed || 'n', 'rm: aborted.');
      }
      return;
    }

    if (!trimmed) return;
    setCmdHistory((prev) => [...prev.slice(-49), trimmed]);
    setHistoryCursor(null);

    let expanded = trimmed;
    const rawParts = trimmed.split(/\s+/);
    if (rawParts[0] === '..') expanded = ['cd', '..', ...rawParts.slice(1)].join(' ');
    else if (rawParts[0] && COMMAND_ALIASES[rawParts[0].toLowerCase()]) {
      expanded = [COMMAND_ALIASES[rawParts[0].toLowerCase()], ...rawParts.slice(1)].join(' ');
    }

    if (isRmRfRoot(expanded)) {
      appendLine(promptPrefix, trimmed, "rm: it is dangerous to operate recursively on '/'", 'warn');
      setConfirmSelfDestruct(true);
      return;
    }

    const [cmd = '', ...args] = expanded.split(/\s+/);
    const low = cmd.toLowerCase();
    const restArg = args.join(' ');

    if (low === 'clear') {
      setTerminalHistory([]);
      return;
    }

    if (low === 'help') {
      appendLine(
        promptPrefix,
        trimmed,
        [
          `commands: ${SHELL_COMMANDS.join(', ')}`,
          'tab completes paths, up/down recalls history, ctrl+l clears',
        ].join('\n')
      );
      return;
    }

    if (low === 'whoami') {
      appendLine(promptPrefix, trimmed, `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.location}`);
      return;
    }

    if (low === 'echo') {
      appendLine(promptPrefix, trimmed, restArg);
      return;
    }

    if (low === 'pwd') {
      const base = `/home/juleskuy/${snapshot.repoName}`;
      appendLine(
        promptPrefix,
        trimmed,
        cwdSegments.length ? `${base}/${cwdSegments.join('/')}` : base
      );
      return;
    }

    if (low === 'history') {
      const nextHist = [...cmdHistory, trimmed];
      appendLine(
        promptPrefix,
        trimmed,
        nextHist.map((item, i) => `${String(i + 1).padStart(4, ' ')}  ${item}`).join('\n')
      );
      return;
    }

    if (low === 'cd') {
      const res = resolvePath(restArg, cwdSegments);
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `cd: ${res.message}`);
      else if (res.type === 'file') appendLine(promptPrefix, trimmed, `cd: ${restArg}: Not a directory`);
      else {
        setCwdSegments(res.segments);
        appendLine(promptPrefix, trimmed, '');
      }
      return;
    }

    if (low === 'ls') {
      const res = restArg ? resolvePath(restArg, cwdSegments) : { type: 'dir' as const, segments: cwdSegments };
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `ls: ${res.message}`);
      else if (res.type === 'file') appendLine(promptPrefix, trimmed, res.file.path);
      else {
        const items = listDirectory(res.segments);
        appendLine(
          promptPrefix,
          trimmed,
          items.map((e) => (e.type === 'dir' ? `${e.name}/` : e.name)).join('   ')
        );
      }
      return;
    }

    if (low === 'tree') {
      const res = restArg ? resolvePath(restArg, cwdSegments) : { type: 'dir' as const, segments: cwdSegments };
      if (res.type === 'error') {
        appendLine(promptPrefix, trimmed, `tree: ${res.message}`);
        return;
      }
      if (res.type === 'file') {
        appendLine(promptPrefix, trimmed, res.file.path);
        return;
      }
      const lines: string[] = [restArg || (cwdSegments.length ? cwdSegments.join('/') : '.')];
      const walk = (segs: string[], indent: string) => {
        const entries = listDirectory(segs);
        entries.forEach((entry, idx) => {
          const last = idx === entries.length - 1;
          lines.push(`${indent}${last ? '└── ' : '├── '}${entry.name}${entry.type === 'dir' ? '/' : ''}`);
          if (entry.type === 'dir') walk([...segs, entry.name], `${indent}${last ? '    ' : '│   '}`);
        });
      };
      walk(res.segments, '');
      appendLine(promptPrefix, trimmed, lines.join('\n'));
      return;
    }

    if (low === 'cat' || low === 'open') {
      const res = resolvePath(restArg, cwdSegments);
      if (res.type === 'error') appendLine(promptPrefix, trimmed, `${low}: ${res.message}`);
      else if (res.type === 'dir') appendLine(promptPrefix, trimmed, `${low}: ${restArg || '.'}: Is a directory`);
      else {
        setSelectedPath(res.file.path);
        appendLine(
          promptPrefix,
          trimmed,
          low === 'open' ? `opening ${res.file.path}` : res.file.content.split('\n').slice(0, 14).join('\n')
        );
      }
      return;
    }

    if (low === 'grep') {
      const [pattern] = args;
      if (!pattern) {
        appendLine(promptPrefix, trimmed, 'usage: grep <pattern>');
        return;
      }
      const needle = pattern.toLowerCase();
      const hits: string[] = [];
      for (const file of allFiles) {
        file.content.split('\n').forEach((line, idx) => {
          if (line.toLowerCase().includes(needle) && hits.length < 40) {
            hits.push(`${file.path}:${idx + 1}: ${line.trim().slice(0, 96)}`);
          }
        });
      }
      appendLine(promptPrefix, trimmed, hits.length ? hits.join('\n') : `grep: no matches for "${pattern}"`);
      return;
    }

    if (low === 'git') {
      const header = `${snapshot.branch} · ${snapshot.updatedLabel[locale]} · ${snapshot.commitCount} commits`;
      const weeks = [3, 5, 4, 7, 6, 8, 5, 9, 10, 7, 11, 8, 6, 12, 9, 11, 14, 10, 8, 13, 15, 9, 12, 16, 14, 15];
      const graph = buildCommitHistogram(weeks, header);
      if (args[0] === 'log') {
        const logLines = snapshot.commits.map((c) => `* ${c.hash} (${c.date}) ${c.message}`).join('\n');
        appendLine(promptPrefix, trimmed, `${graph}\n\n${logLines}`);
      } else {
        appendLine(promptPrefix, trimmed, graph);
      }
      return;
    }

    if (low === 'cv') {
      appendLine(promptPrefix, trimmed, `Generating Zulfan_Nurrahman_Resume_${locale.toUpperCase()}.pdf ...`);
      void generateResumePDF(locale, () => undefined);
      return;
    }

    if (low === 'stack') {
      appendLine(
        promptPrefix,
        trimmed,
        'Frontend: Next.js 16 · React 19 · TypeScript · Vue/Vuex · Tailwind 4\nBackend: Cloudflare Workers · Node.js · Laravel · PHP MVC · REST API\nData: Cloudflare D1 · MySQL · PostgreSQL · Firebase · Drizzle ORM'
      );
      return;
    }

    if (low === 'projects') {
      appendLine(
        promptPrefix,
        trimmed,
        '12 Shipped Projects -> Rensa ID (CMS + Landing), SpendSense (1,200+ MAU), Apotikita (-65% load), Pancaran Kasih Abadi (16 branches), PLN Maps, Spice Route, Nusa Noir, RFID Manager, Wedding Inv, Jule Bot, Grow a Garden'
      );
      return;
    }

    if (low === 'socials') {
      appendLine(
        promptPrefix,
        trimmed,
        `Email: ${PROFILE.email}\nWhatsApp: ${PROFILE.phone}\nGitHub: ${PROFILE.github}\nLinkedIn: ${PROFILE.linkedin}`
      );
      return;
    }

    if (low === 'juleprod') {
      appendLine(promptPrefix, trimmed, `Opening studio bridge: ${STUDIO_URL}`);
      window.open(STUDIO_URL, '_blank', 'noopener,noreferrer');
      return;
    }

    const hint = suggestCommand(low);
    appendLine(
      promptPrefix,
      trimmed,
      hint ? `command not found: ${cmd} — did you mean "${hint}"?` : `command not found: ${cmd}. Run "help" to list commands.`
    );
  }

  function handleTerminalKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (selfDestructing) return;

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setTerminalHistory([]);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = historyCursor === null ? cmdHistory.length - 1 : Math.max(0, historyCursor - 1);
      setHistoryCursor(next);
      setTerminalInput(cmdHistory[next] ?? '');
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === null) return;
      const next = historyCursor + 1;
      if (next >= cmdHistory.length) {
        setHistoryCursor(null);
        setTerminalInput('');
      } else {
        setHistoryCursor(next);
        setTerminalInput(cmdHistory[next] ?? '');
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const completed = completeShellPath(terminalInput, cwdSegments, allFiles, allDirs);
      if (completed !== null) setTerminalInput(completed);
    }
  }

  function handleTerminalSubmit(e: FormEvent) {
    e.preventDefault();
    if (selfDestructing) return;
    runVirtualCommand(terminalInput);
    setTerminalInput('');
  }

  const codeLines = activeFile.content.split('\n');

  function syncMinimapThumb() {
    const el = codeScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight) {
      setMinimapThumb({ topPct: 0, heightPct: 100 });
      return;
    }
    const heightPct = Math.max(14, (clientHeight / scrollHeight) * 100);
    const maxTop = 100 - heightPct;
    const topPct = (scrollTop / (scrollHeight - clientHeight)) * maxTop;
    setMinimapThumb({ topPct, heightPct });
  }

  function scrubCodeFromPointer(clientY: number) {
    const el = codeScrollRef.current;
    const map = minimapRef.current;
    if (!el || !map) return;
    const rect = map.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
    el.scrollTop = ratio * Math.max(0, el.scrollHeight - el.clientHeight);
    syncMinimapThumb();
  }

  useEffect(() => {
    if (codeScrollRef.current) {
      codeScrollRef.current.scrollTop = 0;
    }
    const id = requestAnimationFrame(syncMinimapThumb);
    return () => cancelAnimationFrame(id);
  }, [activeFile.path, edition, terminalOpen]);

  return (
    <>
      {crashed ? (
        <Bios404Screen
          locale={locale}
          variant="crash"
          onReboot={() => {
            setCrashed(false);
            setConfirmSelfDestruct(false);
            setTerminalHistory([
              {
                id: `reboot-${Date.now()}`,
                kind: 'out',
                text: 'System restored cleanly. Run "help" to continue.',
              },
            ]);
          }}
        />
      ) : null}

      <RepoScrollScaleStage
        header={
          <div className="mb-[28px] flex flex-col justify-between gap-[12px] px-[4px] lg:flex-row lg:items-end lg:px-[40px]">
            <div>
              <p className="font-mono text-caption-10 text-[#575a6b] uppercase">{copy.eyebrow}</p>
              <SplitLineReveal
                as="h2"
                text={copy.heading}
                className="text-headline-10 mt-[6px] font-medium text-[#111116]"
              />
            </div>
            <p className="text-body-10 max-w-[460px] text-[#575a6b]">{copy.subcopy}</p>
          </div>
        }
      >
        {(bleed) => (
          <CheckerFrame
            bleed={bleed}
            innerClassName={`relative flex flex-col text-white transition-[height] duration-300 ${
              bleed
                ? 'h-svh min-h-[600px]'
                : 'h-[82svh] min-h-[560px] lg:h-[calc(100svh-32px)]'
            }`}
          >
            <div className="relative flex h-[48px] shrink-0 items-center justify-between gap-[6px] border-b border-white/10 px-[8px] lg:h-[34px] lg:justify-center lg:px-[12px]">
              <div className="flex min-w-0 items-center gap-[4px] lg:absolute lg:top-1/2 lg:left-[8px] lg:-translate-y-1/2">
                <button
                  type="button"
                  aria-label="Open files"
                  onClick={() => setMobileFilesOpen((v) => !v)}
                  className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[4px] text-white/75 hover:bg-white/10 hover:text-white lg:hidden"
                >
                  <Folder className="h-[15px] w-[15px]" />
                </button>

                <div className="relative isolate flex min-w-0 items-center gap-[2px] rounded-[4px] bg-white/5 p-[2px]">
                  <button
                    type="button"
                    aria-label="Portfolio Dossier"
                    onClick={() => switchEdition('portfolio-dossier')}
                    className={`relative cursor-pointer rounded-[4px] px-[7px] py-[4px] font-mono text-caption-10 tracking-wide whitespace-nowrap uppercase transition-colors sm:px-[8px] lg:py-[2px] ${
                      edition === 'portfolio-dossier'
                        ? 'bg-white/15 text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">Dossier</span>
                    <span className="hidden sm:inline">Portfolio Dossier</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Production Stack"
                    onClick={() => switchEdition('production-blueprints')}
                    className={`relative cursor-pointer rounded-[4px] px-[7px] py-[4px] font-mono text-caption-10 tracking-wide whitespace-nowrap uppercase transition-colors sm:px-[8px] lg:py-[2px] ${
                      edition === 'production-blueprints'
                        ? 'bg-white/15 text-white'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">Stack</span>
                    <span className="hidden sm:inline">Production Stack</span>
                  </button>
                </div>
              </div>

              <span className="hidden max-w-1/3 truncate font-mono text-caption-10 tracking-wide text-white/60 uppercase lg:block">
                {copy.hint}
              </span>

              <div className="flex shrink-0 items-center gap-[4px] lg:absolute lg:top-1/2 lg:right-[8px] lg:-translate-y-1/2">
                <button
                  type="button"
                  aria-label={terminalOpen ? 'Hide terminal' : 'Show terminal'}
                  onClick={() => setTerminalOpen((prev) => !prev)}
                  className={`flex h-[32px] cursor-pointer items-center justify-center gap-[6px] rounded-[4px] px-[8px] transition-colors lg:h-[24px] ${
                    terminalOpen
                      ? 'bg-white/10 text-white'
                      : 'text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <TerminalIcon className="h-[13px] w-[13px]" aria-hidden="true" />
                  <kbd className="hidden rounded-[4px] border border-white/15 px-[5px] py-[1px] font-mono text-[11px] leading-none text-white/60 sm:inline-block">
                    Ctrl J
                  </kbd>
                </button>

                <button
                  type="button"
                  aria-label={copy.searchFiles}
                  onClick={() => setSearchOpen(true)}
                  className="flex h-[32px] cursor-pointer items-center justify-center gap-[6px] rounded-[4px] px-[8px] text-white/60 transition-colors hover:bg-white/10 hover:text-white lg:h-[24px]"
                >
                  <Search className="h-[13px] w-[13px]" aria-hidden="true" />
                  <kbd className="hidden rounded-[4px] border border-white/15 px-[5px] py-[1px] font-mono text-[11px] leading-none text-white/60 sm:inline-block">
                    Ctrl K
                  </kbd>
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1">
              <aside
                aria-label="Repository file tree"
                style={{ width: `${sidebarWidth}px` }}
                className={`${
                  mobileFilesOpen ? 'absolute inset-y-0 left-0 z-20 flex bg-[#111116] shadow-2xl' : 'hidden lg:flex'
                } shrink-0 flex-col border-r border-white/10 lg:static`}
              >
                <div className="flex items-center justify-between border-b border-white/10 px-[14px] py-[10px] font-mono text-caption-10 tracking-wide text-white/60 uppercase">
                  <span className="truncate">{snapshot.repoName}</span>
                  <button
                    type="button"
                    onClick={() => setMobileFilesOpen(false)}
                    aria-label="Close files"
                    className="text-white/50 hover:text-white lg:hidden"
                  >
                    <X className="h-[14px] w-[14px]" />
                  </button>
                </div>
                <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto p-[8px] font-mono text-caption-10">
                  {groupedFolders.map(([folder, files]) => {
                    const isCollapsed = Boolean(collapsedFolders[folder]);
                    return (
                      <div key={folder} className="mb-[4px]">
                        {folder !== '/' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setCollapsedFolders((prev) => ({ ...prev, [folder]: !prev[folder] }))
                            }
                            className="flex w-full cursor-pointer items-center gap-[6px] rounded-[4px] px-[8px] py-[5px] text-left text-white/50 hover:bg-white/5 hover:text-white"
                          >
                            {isCollapsed ? (
                              <Folder className="h-[13px] w-[13px] shrink-0" />
                            ) : (
                              <FolderOpen className="h-[13px] w-[13px] shrink-0" />
                            )}
                            <span className="truncate">{folder}</span>
                          </button>
                        ) : null}
                        {!isCollapsed ? (
                          <ul className={folder !== '/' ? 'ml-[12px] border-l border-white/10 pl-[6px]' : ''}>
                            {files.map((file) => {
                              const active = file.path === activeFile.path;
                              return (
                                <li key={file.path}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSelectedPath(file.path);
                                      setMobileFilesOpen(false);
                                    }}
                                    className={`flex w-full cursor-pointer items-center gap-[6px] rounded-[4px] px-[8px] py-[5px] text-left transition-colors ${
                                      active
                                        ? 'bg-white/10 font-semibold text-white'
                                        : 'text-white/55 hover:bg-white/5 hover:text-white'
                                    }`}
                                  >
                                    <FileCode2 className="h-[12px] w-[12px] shrink-0 text-[#9fb6d6]" />
                                    <span className="truncate">{file.name}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </aside>

              <button
                type="button"
                aria-label="Resize file explorer"
                onPointerDown={(e) => {
                  dragModeRef.current = 'sidebar';
                  dragStartRef.current = { x: e.clientX, y: e.clientY, w: sidebarWidth, h: terminalHeight };
                }}
                className="group relative hidden w-[4px] shrink-0 cursor-col-resize touch-none outline-none lg:block"
              >
                <span className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10 transition-colors group-hover:bg-white/40" />
              </button>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-[16px] py-[10px] font-mono text-caption-10 tracking-wide text-white/60 uppercase">
                  <span className="truncate text-white/80">{activeFile.path}</span>
                  <span className="hidden text-white/60 sm:inline">{activeFile.language}</span>
                </div>

                <div className="flex min-h-0 flex-1 bg-black/30">
                  <div
                    ref={codeScrollRef}
                    onScroll={syncMinimapThumb}
                    className="scrollbar-thin min-h-0 flex-1 overflow-auto p-[16px] font-mono text-caption-10 leading-[1.65]"
                  >
                    {codeLines.map((line, i) => (
                      <div key={i} className="flex gap-[16px]">
                        <span className="w-[28px] shrink-0 text-right text-white/25 select-none">
                          {i + 1}
                        </span>
                        <span className="min-w-0 whitespace-pre">{renderHighlightedLine(line)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative hidden w-[64px] shrink-0 overflow-hidden border-l border-white/10 bg-black/20 sm:block">
                    <button
                      ref={minimapRef}
                      type="button"
                      aria-label="Scroll via minimap"
                      onPointerDown={(e) => {
                        minimapDragRef.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                        scrubCodeFromPointer(e.clientY);
                      }}
                      onPointerMove={(e) => {
                        if (!minimapDragRef.current) return;
                        scrubCodeFromPointer(e.clientY);
                      }}
                      onPointerUp={(e) => {
                        minimapDragRef.current = false;
                        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                          e.currentTarget.releasePointerCapture(e.pointerId);
                        }
                      }}
                      className="relative flex h-full w-full cursor-pointer flex-col items-stretch justify-start touch-none p-[8px] text-left outline-none select-none"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 border-y border-white/25 bg-white/12 transition-[top] duration-75"
                        style={{
                          top: `${minimapThumb.topPct}%`,
                          height: `${minimapThumb.heightPct}%`,
                        }}
                      />
                      <span aria-hidden="true" className="relative z-10 flex flex-col gap-[3px]">
                        {codeLines.slice(0, 72).map((line, i) => {
                          const len = Math.min(100, Math.max(8, Math.round((line.trim().length / 64) * 100)));
                          const isKey = /^\s*(import|export|function|const|class|CREATE)/.test(line);
                          return (
                            <span
                              key={i}
                              className="block h-[2px] rounded-full"
                              style={{
                                width: `${len}%`,
                                marginLeft: `${Math.min(16, line.search(/\S|$/) * 1.5)}px`,
                                backgroundColor: isKey
                                  ? 'rgba(159, 182, 214, 0.58)'
                                  : 'rgba(255, 255, 255, 0.18)',
                              }}
                            />
                          );
                        })}
                      </span>
                    </button>
                  </div>
                </div>

                {terminalOpen ? (
                  <>
                    <button
                      type="button"
                      aria-label="Resize terminal"
                      onPointerDown={(e) => {
                        dragModeRef.current = 'terminal';
                        dragStartRef.current = {
                          x: e.clientX,
                          y: e.clientY,
                          w: sidebarWidth,
                          h: terminalHeight,
                        };
                      }}
                      className="group relative hidden h-[4px] shrink-0 cursor-row-resize touch-none outline-none lg:block"
                    >
                      <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10 transition-colors group-hover:bg-white/40" />
                    </button>

                    <section
                      aria-label="Terminal"
                      style={{ height: `${terminalHeight}px` }}
                      className="flex min-h-[128px] shrink-0 flex-col border-t border-white/10 bg-[#1a1a22] lg:border-t-0"
                    >
                      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-[16px] py-[6px] font-mono text-caption-10 tracking-wide text-white/60 uppercase">
                        <span>Terminal</span>
                        <div className="flex items-center gap-[6px]">
                          {['cv', 'stack', 'git', 'help'].map((quick) => (
                            <button
                              key={quick}
                              type="button"
                              onClick={() => runVirtualCommand(quick)}
                              className="cursor-pointer rounded-[2px] border border-white/15 px-[6px] py-[2px] text-[10px] text-white/60 hover:border-white/40 hover:text-white"
                            >
                              {quick}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div
                        ref={terminalScrollRef}
                        className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-[16px] py-[10px] font-mono text-caption-10 leading-relaxed"
                      >
                        {terminalHistory.map((item) => (
                          <pre
                            key={item.id}
                            className={`mb-[4px] font-mono whitespace-pre-wrap ${
                              item.kind === 'cmd'
                                ? 'text-[#9fb6d6]'
                                : item.kind === 'warn'
                                  ? 'text-[#9285ff]'
                                  : 'text-white/75'
                            }`}
                          >
                            {item.text}
                          </pre>
                        ))}
                        {!selfDestructing ? (
                          <form onSubmit={handleTerminalSubmit} className="mt-[4px] flex items-center gap-[8px]">
                            <span className="shrink-0 text-[#a5b4fc]">{promptPrefix}</span>
                            <label htmlFor="repo-terminal-input" className="sr-only">
                              Virtual terminal command
                            </label>
                            <input
                              id="repo-terminal-input"
                              type="text"
                              value={terminalInput}
                              onChange={(e) => setTerminalInput(e.target.value)}
                              onKeyDown={handleTerminalKeyDown}
                              placeholder={confirmSelfDestruct ? 'y / n' : 'help, ls, cv, stack, git...'}
                              className="flex-1 bg-transparent font-mono text-caption-10 text-white caret-[#9285ff] outline-none placeholder:text-white/25"
                            />
                          </form>
                        ) : null}
                      </div>
                    </section>
                  </>
                ) : null}
              </div>
            </div>

            <div className="flex h-[28px] shrink-0 items-center justify-between gap-[12px] border-t border-white/10 px-[16px] font-mono text-caption-10 tracking-wide text-white/60 uppercase">
              <div className="flex min-w-0 items-center gap-[10px]">
                <span className="flex shrink-0 items-center gap-[5px]">
                  <span className="text-white/60">⎇</span>
                  <span>{snapshot.branch}</span>
                </span>
                <span className="hidden h-[10px] w-px shrink-0 bg-white/10 sm:block" />
                <span className="flex min-w-0 items-center gap-[6px]">
                  <span className="h-[6px] w-[6px] shrink-0 animate-pulse rounded-full bg-[#a5b4fc] motion-reduce:animate-none" />
                  <span className="truncate">{snapshot.updatedLabel[locale]}</span>
                </span>
              </div>

              <button
                type="button"
                aria-label="Show the commit graph in the terminal"
                onClick={() => runVirtualCommand('git')}
                className="flex shrink-0 cursor-pointer items-center gap-[6px] rounded-[4px] px-[6px] py-[2px] leading-none transition-colors hover:bg-white/10 hover:text-white"
              >
                <GitBranch className="h-[12px] w-[12px] text-white/60" aria-hidden="true" />
                <span>{snapshot.commitCount} commits</span>
              </button>
            </div>

            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  ref={searchDialogRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Search project files"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 z-30 flex items-start justify-center bg-black/75 p-[16px] pt-[56px] backdrop-blur-[2px]"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setSearchOpen(false);
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-[540px]"
                  >
                    <CheckerFrame innerClassName="bg-[#111116]">
                      <div className="flex items-center gap-[8px] border-b border-white/10 px-[14px] py-[10px]">
                        <Search className="h-[14px] w-[14px] text-white/60" aria-hidden="true" />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setActiveSearchIdx(0);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'ArrowDown') {
                              e.preventDefault();
                              if (filteredFiles.length > 0) {
                                setActiveSearchIdx((i) => Math.min(filteredFiles.length - 1, i + 1));
                              }
                            } else if (e.key === 'ArrowUp') {
                              e.preventDefault();
                              setActiveSearchIdx((i) => Math.max(0, i - 1));
                            } else if (e.key === 'Enter' && filteredFiles[activeSearchIdx]) {
                              e.preventDefault();
                              setSelectedPath(filteredFiles[activeSearchIdx].path);
                              setSearchOpen(false);
                            }
                          }}
                          placeholder="Search project files..."
                          className="flex-1 bg-transparent font-mono text-caption-10 text-white caret-[#9285ff] outline-none placeholder:text-white/60"
                        />
                        <button
                          type="button"
                          onClick={() => setSearchOpen(false)}
                          aria-label="Close file search"
                          className="cursor-pointer rounded-[4px] p-[4px] text-white/60 hover:text-white"
                        >
                          <X className="h-[14px] w-[14px]" />
                        </button>
                      </div>

                      <ul
                        data-lenis-prevent
                        className="scrollbar-thin max-h-[280px] overflow-y-auto p-[6px] font-mono text-caption-10"
                      >
                        {filteredFiles.length === 0 ? (
                          <li className="px-[12px] py-[24px] text-center text-white/60">
                            No matching files in {snapshot.repoName}
                          </li>
                        ) : (
                          filteredFiles.map((file, idx) => (
                            <li key={file.path}>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedPath(file.path);
                                  setSearchOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-[12px] rounded-[4px] px-[12px] py-[8px] text-left transition-colors ${
                                  idx === activeSearchIdx
                                    ? 'bg-white/10 text-white'
                                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                                }`}
                              >
                                <span className="font-semibold text-white">{file.name}</span>
                                <span className="truncate text-[11px] text-white/60">{file.path}</span>
                              </button>
                            </li>
                          ))
                        )}
                      </ul>
                    </CheckerFrame>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </CheckerFrame>
        )}
      </RepoScrollScaleStage>
    </>
  );
}

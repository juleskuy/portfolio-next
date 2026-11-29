import { describe, it, expect } from 'vitest';
import { completeShellPath } from '@/components/RepoExplorerIDE';
import { REPO_SNAPSHOTS } from '@/content/repo-snapshots';

describe('completeShellPath', () => {
  const dossierFiles = REPO_SNAPSHOTS['portfolio-dossier'].files;

  it('completes a unique shell command when no argument is typed yet', () => {
    expect(completeShellPath('ca', [], dossierFiles)).toBe('cat ');
    expect(completeShellPath('tr', [], dossierFiles)).toBe('tree ');
    expect(completeShellPath('   ', [], dossierFiles)).toBeNull();
  });

  it('completes directories and files from repository root', () => {
    expect(completeShellPath('cat src/con', [], dossierFiles)).toBe('cat src/content/');
    expect(completeShellPath('cat src/content/', [], dossierFiles)).toBe(
      'cat src/content/profile.config.ts'
    );
    expect(completeShellPath('cat README', [], dossierFiles)).toBe('cat README.md');
    expect(completeShellPath('cat readme', [], dossierFiles)).toBe('cat README.md');
  });

  it('completes paths relative to cwdSegments and handles parent traversal and ~/ prefixes', () => {
    expect(completeShellPath('cat con', ['src'], dossierFiles)).toBe('cat content/');
    expect(completeShellPath('cat ../d', ['src'], dossierFiles)).toBe('cat ../data/');
    expect(completeShellPath('cd ~/s', ['src', 'content'], dossierFiles)).toBe('cd ~/src/');
    expect(completeShellPath('ls /d', ['src'], dossierFiles)).toBe('ls /data/');
  });

  it('returns longest common prefix for multiple matches or null when unambiguous progress is impossible', () => {
    const files = [
      { path: 'src/config-alpha.ts', name: 'config-alpha.ts', language: 'ts', content: '' },
      { path: 'src/config-beta.ts', name: 'config-beta.ts', language: 'ts', content: '' },
    ];
    expect(completeShellPath('cat src/co', [], files)).toBe('cat src/config-');
    expect(completeShellPath('cat src/config-', [], files)).toBeNull();
    expect(completeShellPath('cat missing/file', [], dossierFiles)).toBeNull();
  });
});

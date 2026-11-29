import { describe, it, expect } from 'vitest';
import { shouldBiosKeyTriggerReboot } from '@/components/Bios404Screen';

describe('shouldBiosKeyTriggerReboot', () => {
  it('allows Tab, modifiers, navigation arrows, and mode hotkeys in post mode without rebooting', () => {
    const ignored = [
      'Tab',
      'Shift',
      'CapsLock',
      'AltGraph',
      'Control',
      'Meta',
      'Alt',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'PageUp',
      'PageDown',
      'Home',
      'End',
      'Escape',
      'F1',
      'F11',
      'Delete',
    ];
    for (const key of ignored) {
      expect(shouldBiosKeyTriggerReboot(key, 'post', false)).toBe(false);
    }
  });

  it('triggers reboot on normal character keys and non-interactive Enter/Space in post mode', () => {
    expect(shouldBiosKeyTriggerReboot('a', 'post', false)).toBe(true);
    expect(shouldBiosKeyTriggerReboot(' ', 'post', false)).toBe(true);
    expect(shouldBiosKeyTriggerReboot('Enter', 'post', false)).toBe(true);
  });

  it('does not hijack Enter or Space on focused interactive controls in post mode', () => {
    expect(shouldBiosKeyTriggerReboot('Enter', 'post', true)).toBe(false);
    expect(shouldBiosKeyTriggerReboot(' ', 'post', true)).toBe(false);
  });

  it('does not hijack Enter on focused links or buttons in setup or boot mode', () => {
    expect(shouldBiosKeyTriggerReboot('Enter', 'setup', true)).toBe(false);
    expect(shouldBiosKeyTriggerReboot('Enter', 'boot', true)).toBe(false);
    expect(shouldBiosKeyTriggerReboot('Enter', 'setup', false)).toBe(true);
    expect(shouldBiosKeyTriggerReboot('Enter', 'boot', false)).toBe(true);
    expect(shouldBiosKeyTriggerReboot('a', 'setup', false)).toBe(false);
    expect(shouldBiosKeyTriggerReboot('a', 'boot', false)).toBe(false);
  });
});

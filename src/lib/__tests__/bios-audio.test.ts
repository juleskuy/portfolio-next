import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

function createMockAudioContext(initialState: 'suspended' | 'running', resolveToState: 'running' | 'suspended' = 'running') {
  const osc = {
    type: 'sine',
    frequency: { setValueAtTime: vi.fn() },
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
  };
  const gain = {
    gain: {
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(),
  };

  const ctx = {
    state: initialState,
    currentTime: 1.5,
    destination: {},
    createOscillator: vi.fn(() => osc),
    createGain: vi.fn(() => gain),
    resume: vi.fn(
      () =>
        new Promise<void>((resolve) => {
          queueMicrotask(() => {
            ctx.state = resolveToState;
            resolve();
          });
        })
    ),
  };

  return { ctx, osc, gain };
}

describe('bios-audio', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('schedules the POST beep after async resume on a cold suspended AudioContext', async () => {
    const { ctx, osc } = createMockAudioContext('suspended', 'running');
    vi.stubGlobal('window', {
      AudioContext: vi.fn(function MockAudioContext() {
        return ctx;
      }),
    });

    const { unlockBiosAudio, playBiosPostBeep } = await import('@/lib/bios-audio');
    unlockBiosAudio();
    playBiosPostBeep();

    expect(ctx.resume).toHaveBeenCalled();
    expect(osc.start).not.toHaveBeenCalled();

    await vi.waitFor(() => {
      expect(osc.start).toHaveBeenCalledWith(1.5);
      expect(osc.stop).toHaveBeenCalledWith(1.72);
    });
  });

  it('schedules immediately when AudioContext is already running', async () => {
    const { ctx, osc } = createMockAudioContext('running', 'running');
    vi.stubGlobal('window', {
      AudioContext: vi.fn(function MockAudioContext() {
        return ctx;
      }),
    });

    const { unlockBiosAudio, playBiosPostBeep } = await import('@/lib/bios-audio');
    unlockBiosAudio();
    playBiosPostBeep();

    expect(ctx.resume).not.toHaveBeenCalled();
    expect(osc.start).toHaveBeenCalledWith(1.5);
  });

  it('does not schedule beep if resume leaves context suspended or rejects', async () => {
    const { ctx, osc } = createMockAudioContext('suspended', 'suspended');
    ctx.resume = vi.fn(async () => {
      throw new Error('blocked');
    });
    vi.stubGlobal('window', {
      AudioContext: vi.fn(function MockAudioContext() {
        return ctx;
      }),
    });

    const { unlockBiosAudio, playBiosPostBeep } = await import('@/lib/bios-audio');
    unlockBiosAudio();
    playBiosPostBeep();

    await Promise.resolve();
    await Promise.resolve();
    expect(osc.start).not.toHaveBeenCalled();
  });
});

import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { VoiceGroup } from './VoiceGroup';

describe('VoiceGroup', () => {
  afterEach(() => {
    cleanup();
  });

  it('toggles group content without active press scaling that shifts the left chevron', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();

    render(
      <VoiceGroup
        name="start.txt"
        summary="2 个文件"
        ids={['a.wav', 'b.wav']}
        selected={new Set(['a.wav'])}
        onToggle={onToggle}
      >
        {() => <div>音频列表项</div>}
      </VoiceGroup>,
    );

    const toggleButton = screen.getByRole('button', { name: /start\.txt/ });
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(toggleButton).toHaveClass('active:transform-none');
    expect(screen.queryByText('音频列表项')).not.toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', { name: '全选 start.txt' }) as HTMLInputElement;
    expect(checkbox.indeterminate).toBe(true);
    await user.click(checkbox);
    expect(onToggle).toHaveBeenCalledWith(['a.wav', 'b.wav']);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('音频列表项')).toBeInTheDocument();

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('音频列表项')).not.toBeInTheDocument();
  });
});

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import BorderGlow from './BorderGlow';

interface BaseGlowProps {
  children: ReactNode;
  variant?: 'accent' | 'subtle';
  wrapperClassName?: string;
}

type StudioButtonProps = BaseGlowProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type StudioLinkButtonProps = BaseGlowProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function StudioButton(props: StudioButtonProps | StudioLinkButtonProps) {
  const {
    children,
    variant = 'subtle',
    wrapperClassName = '',
    className = '',
    ...rest
  } = props;

  const bg = variant === 'accent' ? '#17140e' : '#0c0e13';
  const glowColor = variant === 'accent' ? '39 58% 64%' : '39 46% 61%';

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <BorderGlow
        backgroundColor={bg}
        glowColor={glowColor}
        borderRadius={2}
        glowRadius={20}
        glowIntensity={variant === 'accent' ? 1.1 : 0.85}
        className={wrapperClassName}
      >
        <a
          {...anchorProps}
          className={`btn-tactile inline-flex items-center justify-center ${className}`}
        >
          {children}
        </a>
      </BorderGlow>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <BorderGlow
      backgroundColor={bg}
      glowColor={glowColor}
      borderRadius={2}
      glowRadius={20}
      glowIntensity={variant === 'accent' ? 1.1 : 0.85}
      className={wrapperClassName}
    >
      <button
        type={buttonProps.type ?? 'button'}
        {...buttonProps}
        className={`btn-tactile inline-flex cursor-pointer items-center justify-center ${className}`}
      >
        {children}
      </button>
    </BorderGlow>
  );
}

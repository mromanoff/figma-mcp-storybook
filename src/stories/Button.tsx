import React from 'react';

import './button.css';

export interface ButtonProps {
  /** Visual variant matching Figma Variant property */
  variant?: 'primary' | 'secondary';
  /** Button label text */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
}

/** Button component — Primary and Secondary variants, with hover states */
export const Button = ({ variant = 'primary', label, ...props }: ButtonProps) => (
  <button
    type="button"
    className={`figma-button figma-button--${variant}`}
    {...props}
  >
    {label}
  </button>
);

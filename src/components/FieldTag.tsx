import React from 'react';

interface FieldTagProps {
  variant: 'required' | 'optional';
}

export const FieldTag: React.FC<FieldTagProps> = ({ variant }) =>
  variant === 'required' ? (
    <span className="badge badge-sm badge-error text-error-content font-extrabold uppercase tracking-wide align-middle ml-2 shrink-0 whitespace-nowrap">
      Obligatorio
    </span>
  ) : (
    <span className="badge badge-sm badge-ghost border border-base-300 text-neutral font-semibold align-middle ml-2 shrink-0 whitespace-nowrap">
      Opcional
    </span>
  );

import React from 'react';

const Card = ({
  children,
  header,
  footer,
  variant = 'elevated', // 'elevated', 'outlined', 'flat'
  hoverable = true,
  className = '',
  padding = 'p-4',
  shadow = 'shadow-md',
  onClick,
}) => {
  const baseStyles = `rounded-lg bg-white dark:bg-gray-800 transition-transform`;

  const variantStyles = {
    elevated: `${shadow}`,
    outlined: 'border border-gray-200 dark:border-gray-700',
    flat: '',
  };

  const hoverStyles = hoverable
    ? 'hover:shadow-lg hover:scale-[1.02]'
    : '';

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${padding} ${className}`}
      onClick={onClick}
    >
      {header && (
        <div className="mb-2 text-lg font-bold text-gray-700 dark:text-white">
          {header}
        </div>
      )}
      <div className="text-gray-600 dark:text-gray-300">{children}</div>
      {footer && (
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;

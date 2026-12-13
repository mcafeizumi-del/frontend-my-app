export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
}) {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    outlineBlue: 'border border-blue-500 text-blue-500 hover:bg-blue-50',
    outlineRed: 'border border-red-500 text-red-500 hover:bg-red-50',
    ghost: 'text-gray-600 hover:text-gray-900',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded text-sm font-medium transition disabled:opacity-50 ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  );
}

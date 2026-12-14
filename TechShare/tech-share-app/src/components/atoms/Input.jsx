export default function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  className = '',
  required = false,
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      translate="no"
      autoComplete="off"
      spellCheck={false}
      className={`w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    />
  );
}
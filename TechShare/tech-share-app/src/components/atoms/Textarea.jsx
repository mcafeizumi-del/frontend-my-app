export default function Textarea({
  value,
  onChange,
  placeholder = '',
  rows = 15,
  className = '',
  required = false,
}) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      required={required}
      translate="no"
      autoComplete="off"
      spellCheck={false}
      className={`w-full p-4 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm leading-relaxed ${className}`}
    />
  );
}
import Input from '../atoms/Input';

export default function SearchBar({ value, onChange, placeholder = '記事を検索...' }) {
  return (
    <div className="mb-8">
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="max-w-md"
      />
    </div>
  );
}

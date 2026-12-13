import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link
      to="/"
      className="text-xl font-bold text-blue-600 hover:text-blue-700 transition"
    >
      TechShare
    </Link>
  );
}

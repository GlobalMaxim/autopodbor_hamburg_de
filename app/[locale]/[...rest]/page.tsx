import { notFound } from 'next/navigation';

// любой несуществующий адрес внутри языка показывает переведённую страницу 404 (app/[locale]/not-found.tsx)
export default function CatchAllPage() {
  notFound();
}

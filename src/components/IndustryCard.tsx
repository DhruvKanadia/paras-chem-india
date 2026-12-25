import Image from 'next/image';
import Link from 'next/link';

interface IndustryCardProps {
  slug: string;
  name: string;
  icon?: string;
  description: string;
  chemicalCount?: number;
  image?: string;
}

export default function IndustryCard({ slug, name, description, image }: IndustryCardProps) {
  return (
    <Link href={`/industries/${slug}`}>
      {image && (
        <div className="photo">
          <Image src={image} alt="" fill sizes="(max-width: 40rem) 100vw, (max-width: 60rem) 50vw, 420px" />
        </div>
      )}
      <h2 style={{ fontSize: 'var(--text-title)' }}>{name}</h2>
      <p>{description}</p>
    </Link>
  );
}

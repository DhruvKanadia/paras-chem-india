import Link from 'next/link';
import Image from 'next/image';

export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" onClick={onClick}>
      <Image src="/logo-mark.png" alt="" width={106} height={100} priority />
      Paras Chem India
    </Link>
  );
}

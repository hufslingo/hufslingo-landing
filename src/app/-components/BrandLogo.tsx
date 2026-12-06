import Image from 'next/image';

/** 서비스명과 나란히 쓰는 ‘꽃잎 사이’ 심벌이다. */
export function BrandLogo({ size = 30 }: { size?: number }) {
  return (
    <Image
      src='/brand/hufs-lingo.svg'
      alt=''
      width={size}
      height={size}
    />
  );
}

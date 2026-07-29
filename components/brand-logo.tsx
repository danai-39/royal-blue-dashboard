import Image from 'next/image'
import { cn } from '@/lib/utils'

type BrandLogoProps = {
  className?: string
  showWordmark?: boolean
  wordmarkClassName?: string
  size?: number
}

export function BrandLogo({
  className,
  showWordmark = true,
  wordmarkClassName,
  size = 32,
}: BrandLogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <Image
        src="/icon.svg"
        alt="Royal Blue"
        width={size}
        height={size}
        className="shrink-0 rounded-[22%]"
        priority
      />
      {showWordmark ? (
        <span
          className={cn(
            'font-semibold tracking-[0.04em] text-[#3B66BC] uppercase',
            wordmarkClassName
          )}
        >
          Royal Blue
        </span>
      ) : null}
    </div>
  )
}

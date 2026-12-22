import logoUrl from '@/assets/gowa-logo.webp'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <img src={logoUrl} alt="GOWA Blast" className="size-8 rounded-lg" />
      <span className="text-lg font-semibold tracking-tight">
        GOWA <span className="text-primary">Blast</span>
      </span>
    </div>
  )
}

'use client'
import { cn } from '@/lib/utils'
import { SearchInput } from '../molecules/SearchInput'
import { Button } from '../atoms/Button'
import { X } from 'lucide-react'

export interface FilterBarProps {
  search?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  filters?: React.ReactNode
  actions?: React.ReactNode
  onReset?: () => void
  hasActiveFilters?: boolean
  className?: string
}

export function FilterBar({
  search, onSearchChange, searchPlaceholder = 'Search…',
  filters, actions, onReset, hasActiveFilters, className,
}: FilterBarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {onSearchChange !== undefined && (
        <SearchInput
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          onClear={() => onSearchChange('')}
          placeholder={searchPlaceholder}
          className="w-64"
        />
      )}
      {filters}
      {hasActiveFilters && onReset && (
        <Button variant="ghost" size="sm" onClick={onReset} className="text-muted-fg">
          <X className="h-3.5 w-3.5" />
          Reset filters
        </Button>
      )}
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </div>
  )
}

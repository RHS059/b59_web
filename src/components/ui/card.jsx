import React from 'react'
import { cn } from '../../lib/utils'

export function Card({className,...props}) { return <section data-slot="card" className={cn('rounded-[2px] border border-border bg-card text-card-foreground',className)} {...props}/> }
export function CardHeader({className,...props}) { return <div data-slot="card-header" className={cn('grid gap-2',className)} {...props}/> }
export function CardTitle({className,...props}) { return <h3 data-slot="card-title" className={cn('font-semibold',className)} {...props}/> }
export function CardContent({className,...props}) { return <div data-slot="card-content" className={cn('text-muted-foreground',className)} {...props}/> }

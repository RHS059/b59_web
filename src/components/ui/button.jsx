import React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva('control inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[2px] border px-4 font-medium outline-none focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      default: 'border-primary bg-primary text-primary-foreground',
      outline: 'border-border bg-background text-foreground',
      ghost: 'border-transparent text-foreground',
    },
  },
  defaultVariants: {variant:'default'},
})

export function Button({className, variant, asChild=false, ...props}) {
  const Comp=asChild?Slot:'button'
  return <Comp data-slot="button" className={cn(buttonVariants({variant,className}))} {...props}/>
}

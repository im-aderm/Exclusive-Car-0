"use client"

import React, { PropsWithChildren } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type PropType = PropsWithChildren<
  React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >
>

export const DotButton: React.FC<PropType> = (props) => {
  const { children, ...restProps } = props

  return (
    <button type="button" {...restProps}>
      <div
        className="rounded-full transition-all duration-300"
      />
      {children}
    </button>
  )
}

export const PrevButton: React.FC<PropType> = (props) => {
  const { children, ...restProps } = props

  return (
    <button
      className="appearance-none touch-manipulation flex items-center justify-center h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white transition-all hover:bg-white/40 disabled:opacity-50"
      type="button"
      {...restProps}
    >
      <ChevronLeft className="h-6 w-6"/>
      {children}
    </button>
  )
}

export const NextButton: React.FC<PropType> = (props) => {
  const { children, ...restProps } = props

  return (
    <button
      className="appearance-none touch-manipulation flex items-center justify-center h-12 w-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white transition-all hover:bg-white/40 disabled:opacity-50"
      type="button"
      {...restProps}
    >
      <ChevronRight className="h-6 w-6"/>
      {children}
    </button>
  )
}

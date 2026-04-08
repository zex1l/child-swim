import { cn } from "../lib/utils"

interface Props {
  type?: 'h1' | 'h2' | 'h3'
  className?: string
  text: string
}

export const Heading = ({type='h2', className, text}:Props) => {
  const Component = type

  const classNamesHeading = {
    h1: 'ttext-4xl lg:text-6xl',
    h2: 'text-2xl lg:text-4xl',
    h3: 'text-xl lg:text-xl'
  }

  return (
    <Component className={cn('font-bold text-dark-teal', classNamesHeading[type], className)}>
      {text}
    </Component>
  )
}
import { Link } from "@tanstack/react-router"
import type { AnchorHTMLAttributes, ReactNode } from "react"
import { cn } from "@/lib/utils"

type AnchorLinkProps = {
  href: string
  children?: ReactNode
  className?: string
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children" | "className">

export const hoverLinkClass =
  "hover:bg-accent hover:text-accent-foreground inline-flex w-fit gap-1 rounded-lg p-1 text-sm font-medium transition duration-300"

export function TitleLink({ children, className, ...props }: AnchorLinkProps) {
  return (
    <a
      {...props}
      className={cn(
        "inline-flex gap-1 font-semibold decoration-primary decoration-2 underline-offset-4 transition duration-300 hover:underline",
        className,
      )}>
      {children}
    </a>
  )
}

type BtnLinkProps = {
  children: ReactNode
  className?: string
  "aria-label"?: string
} & ({ to: "/" } | { to: "/$tab/$num"; params: { tab: string; num: string } })

export function BtnLink({ children, className, ...props }: BtnLinkProps) {
  const classes = cn(
    "flex w-full items-center bg-primary text-primary-foreground hover:bg-primary/80",
    "justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition duration-300",
    className,
  )
  if (props.to === "/") {
    return (
      <Link to="/" aria-label={props["aria-label"]} className={classes}>
        {children}
      </Link>
    )
  }
  return (
    <Link
      to="/$tab/$num"
      params={props.params}
      aria-label={props["aria-label"]}
      className={classes}>
      {children}
    </Link>
  )
}

export function HoverLink({ children, className, ...props }: AnchorLinkProps) {
  return (
    <a {...props} className={cn(hoverLinkClass, className)}>
      {children}
    </a>
  )
}

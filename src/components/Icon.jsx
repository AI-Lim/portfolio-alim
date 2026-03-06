import * as Icons from "lucide-react"

export default function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWidth = 1.8,
  style = {},
  className = ""
}) {
  const LucideIcon = Icons[name]

  if (!LucideIcon) {
    console.warn("Icon not found:", name)
    return null
  }

  return (
    <LucideIcon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      style={style}
      className={className}
    />
  )
}
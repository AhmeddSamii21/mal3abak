// React components for amenity icons
// Each amenity has a unique, distinct SVG icon
// Icons are drawn at 32x32 viewBox with 1.8px stroke width for visibility

interface AmenityIconProps {
  className?: string
}

export function AmenityLighting({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 18V24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 24L10 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 24L22 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 22L8 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 22L24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13 20L11 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M19 20L21 22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityArtificialTurf({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 8L12 12L20 8L28 12L28 24L20 28L12 24L4 28Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 8L12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 8L28 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 12L12 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 12L20 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16L20 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 20L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 24L20 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityChangingRooms({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="8" y="4" width="16" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="8" y="4" width="16" height="24" rx="2" fill="rgba(255,255,255,0.1)" />
      <path d="M12 12H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16H18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 20H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 24V28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="10" r="2" fill="currentColor" />
    </svg>
  )
}

export function AmenityShowers({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M12 4L10 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 4L14 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 4H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 4H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 12L6 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 12L10 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 12L14 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 12L18 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 20L8 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 20L12 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 20L12 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 20L16 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 20L16 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 20L20 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16" cy="30" r="2" fill="currentColor" />
    </svg>
  )
}

export function AmenityCafeteria({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M10 8H22V12H10V8Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 12H22V16H10V12Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 16H22V20H10V16Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 20H22V24H10V20Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 24H14V28H10V24Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M22 24H26V28H22V24Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M18 8V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 8V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 4V2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 4V2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 2L16 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityParking({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6" y="8" width="20" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 14H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 18H14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 22H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 14V24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 20H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 20H26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="24" cy="14" r="2" fill="currentColor" />
      <circle cx="24" cy="18" r="2" fill="currentColor" />
    </svg>
  )
}

export function AmenityWifi({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 22L12 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 22L20 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 14C10 10 14 8 16 8C18 8 22 10 24 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 10C13.5 7 15.5 6 16 6C16.5 6 18.5 7 20 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityBalls({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 6V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L22 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L10 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16V26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L22 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L10 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityRackets({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M14 12L26 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 12L12 24L8 26L4 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 26L6 30" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 24L10 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="26" cy="4" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M24 4L26 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 4L30 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 6L26 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M28 6L30 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 2V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 8V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityGlassWalls({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="6" y="6" width="20" height="20" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M6 12L26 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 18L26 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 6V26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6V26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 14L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 14L26 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 6L12 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 6L18 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityStands({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 8L8 12L12 8L16 12L20 8L24 12L28 8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 14L8 18L12 14L16 18L20 14L24 18L28 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 20L8 24L12 20L16 24L20 20L24 24L28 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 26L8 30L12 26L16 30L20 26L24 30L28 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function AmenityTurf({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 8L12 12L20 8L28 12L28 20L20 24L12 20L4 24Z" fill="rgba(255,255,255,0.1)" stroke="none" />
      <path d="M4 8L12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 8L28 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 12L12 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 12L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16L20 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 20L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityReferee({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 16V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 20L14 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 20L18 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 26L12 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 26L20 28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityTrainingGoals({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 12L6 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 12L8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 20L8 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 12L26 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 12L24 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 20L24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 12H24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 16H26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 20H24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenitySchoolPackages({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 8L16 2L26 8V24L16 30L6 24V8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 8L16 14L26 8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 14V30" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 16H26" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 20H26" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 24H26" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 8V14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export function AmenityFreeHeating({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 6L12 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 6L20 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 6V2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 12L10 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 12L2 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 12V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 12L22 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 12L30 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M26 12V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 12V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 16H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 20H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 20V28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityWaitingArea({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M8 12H14V18H8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 12H24V18H18Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 24H14V28H8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 24H24V28H18Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 10V14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 18V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 18V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

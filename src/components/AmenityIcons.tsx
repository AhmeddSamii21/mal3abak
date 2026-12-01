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
      {/* Ground line */}
      <line x1="6" y1="24" x2="26" y2="24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      
      {/* Grass blades */}
      <path d="M10 24L8 18L10 14L12 18L14 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 24L14 18L16 14L18 18L20 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 24L20 18L22 14L24 18L26 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Additional grass details */}
      <path d="M9 20L11 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15 20L17 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M21 20L23 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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
      {/* Cup/mug body */}
      <path d="M8 12L10 22L22 22L24 12Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Cup handle */}
      <path d="M24 14C26 14 28 16 28 18C28 20 26 22 24 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Cup base */}
      <ellipse cx="16" cy="22" rx="8" ry="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      
      {/* Steam lines */}
      <path d="M12 8C12 6 14 4 14 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 8C16 6 18 4 18 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 8C20 6 22 4 22 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function AmenityParking({ className }: AmenityIconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      {/* Car body */}
      <path d="M6 14L8 20L24 20L26 14Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Car roof */}
      <path d="M8 14L10 10L22 10L24 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Front wheel */}
      <circle cx="10" cy="20" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      
      {/* Rear wheel */}
      <circle cx="22" cy="20" r="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      
      {/* Windows */}
      <path d="M11 12L13 14M19 12L21 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      
      {/* Door line */}
      <line x1="16" y1="10" x2="16" y2="14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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
      {/* Racket head (oval/round) */}
      <ellipse cx="16" cy="14" rx="10" ry="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Racket strings - vertical */}
      <path d="M10 14L10 18M12 12L12 20M14 10L14 22M16 8L16 24M18 10L18 22M20 12L20 20M22 14L22 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      
      {/* Racket strings - horizontal */}
      <path d="M8 14L24 14M8 16L24 16M8 18L24 18M8 20L24 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      
      {/* Racket handle */}
      <rect x="14" y="24" width="4" height="6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Handle grip lines */}
      <line x1="14" y1="26" x2="18" y2="26" stroke="currentColor" strokeWidth="1" />
      <line x1="14" y1="28" x2="18" y2="28" stroke="currentColor" strokeWidth="1" />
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

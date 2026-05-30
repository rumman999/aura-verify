# Project: AI Social Media Content Verifier SaaS
# Stack: React, TypeScript, Tailwind CSS, Vite

## Mission
Create a production-ready, highly accessible frontend tailored for an older, non-technical demographic. The application detects AI-generated deepfakes, text, and media.

## Brand & Aesthetic (Aura + Grammarly Blend)
- **Visual Style:** Ultra-clean, premium, dark-mode biased (Aura style), highly reassuring, and functional.
- **Typography:** Primary font is `Basel grotesk` (fallback: `sans-serif`). Base size is 16px. Leverage oversized typography (`text-xl` to `text-4xl`) to guarantee legibility for seniors.
- **Design Tokens (Aura):**
  - Text Primary: `#ffffff` (For dark backgrounds)
  - Text Secondary: `#161616` (For light UI sections)
  - Text Tertiary: `#a4a4a4` (Muted details)
  - Surface Base: `#000000` (Main background)
  - Surface Muted: `#6e6e6e`
  - Border/Shadows: `box-shadow: rgb(22, 22, 22) 0px 0px 0px 1px`
- **Radii:** Round, friendly edges. Use customized Tailwind pill scales: `radius-xs: 24px`, `radius-sm: 32px`, `radius-md: 50px`.
- **Status Accents (Grammarly Mix):** - Authentic: Reassuring, emerald green (`#10B981`)
  - AI Generated/Suspicious: Clear, amber warning tone (`#F59E0B`)

## Component Code Guidelines
- Write modern React functional components using TypeScript.
- Define explicit interfaces/types for all component props.
- Use native hooks (`useState`, `useEffect`, `useCallback`) for local state management.
- Every interactive element MUST implement clear states in Tailwind: `hover:`, `focus-visible:`, `active:`, and `disabled:`.
- Enforce strict WCAG 2.2 AA contrast rules. Focus indicators must always be visible.

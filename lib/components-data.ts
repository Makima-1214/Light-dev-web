export interface ComponentItem {
  id: string
  label: string
  stack?: string[]
  usage?: string
  status?: "new" | "updated" | "beta"
}

export interface ComponentGroup {
  label: string
  items: ComponentItem[]
}

export const COMPONENT_GROUPS: ComponentGroup[] = [
  {
    label: "Layout",
    items: [
      { id: "navigation", label: "Navigation", stack: ["Tailwind", "Lucide"], usage: "Add to the top of your layout. Supports responsive mobile menu." },
      { id: "header", label: "Header", stack: ["Tailwind"], usage: "Use for page titles and top-level navigation within a section." },
      { id: "footer", label: "Footer", stack: ["Tailwind"], usage: "Minimal footer for the bottom of every page." },
    ],
  },
  {
    label: "Sections",
    items: [
      { id: "hero", label: "Hero Section", stack: ["Tailwind", "Lucide"], usage: "Hero section with title, subtitle, and primary CTA buttons.", status: "updated" },
      { id: "pricing", label: "Pricing", stack: ["Tailwind"], usage: "Comparison table for your product's pricing plans." },
    ],
  },
  {
    label: "Components",
    items: [
      { id: "cards", label: "Cards", stack: ["Tailwind"], usage: "Versatile card components for stats, content, or user profiles." },
      { id: "forms", label: "Forms", stack: ["Tailwind", "React Hook Form"], usage: "Clean form layouts with built-in validation support." },
      { id: "badges", label: "Badges & Tags", stack: ["Tailwind"], usage: "Small labels for status, categories, or counts." },
      { id: "alerts", label: "Alerts", stack: ["Tailwind", "Lucide"], usage: "Feedback messages for user actions (success, error, warning)." },
    ],
  },
  {
    label: "Auth",
    items: [
      { id: "auth-login", label: "Login", stack: ["Tailwind", "Lucide"], usage: "Standard email/password login form." },
      { id: "auth-oauth", label: "Login with OAuth", stack: ["Tailwind", "Lucide"], usage: "Login form with social provider buttons (GitHub, Google)." },
      { id: "auth-register", label: "Register", stack: ["Tailwind"], usage: "Full registration form for new users." },
      { id: "auth-forgot", label: "Forgot Password", stack: ["Tailwind"], usage: "Recovery form to request a password reset link." },
      { id: "auth-otp", label: "OTP Verification", stack: ["Tailwind"], usage: "6-digit code entry for two-factor authentication." },
      { id: "auth-reset", label: "Reset Password", stack: ["Tailwind"], usage: "Set a new password after recovery." },
      { id: "auth-split", label: "Split Layout", stack: ["Tailwind"], usage: "Visual split layout featuring a testimonial and auth form.", status: "new" },
    ],
  },
  {
    label: "UI Components",
    items: [
      { id: "ui-accordion", label: "Accordion", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-accordion" },
      { id: "ui-alert", label: "Alert", stack: ["Shadcn UI", "Tailwind"], usage: "Standard alert component for user notifications." },
      { id: "ui-avatar", label: "Avatar", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-avatar" },
      { id: "ui-badge", label: "Badge", stack: ["Tailwind"], usage: "Simple badge component for labeling." },
      { id: "ui-breadcrumb", label: "Breadcrumb", stack: ["Tailwind", "Lucide"], usage: "Navigation aid for hierarchical page structures." },
      { id: "ui-button", label: "Button", stack: ["Tailwind"], usage: "Primary button component with multiple variants." },
      { id: "ui-card", label: "Card", stack: ["Tailwind"], usage: "Basic container for grouped content." },
      { id: "ui-checkbox", label: "Checkbox", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-checkbox" },
      { id: "ui-collapsible", label: "Collapsible", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-collapsible" },
      { id: "ui-dialog", label: "Dialog", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-dialog" },
      { id: "ui-dropdown", label: "Dropdown Menu", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-dropdown-menu" },
      { id: "ui-hover-card", label: "Hover Card", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-hover-card" },
      { id: "ui-input", label: "Input & Textarea", stack: ["Tailwind"], usage: "Standard text entry components." },
      { id: "ui-pagination", label: "Pagination", stack: ["Tailwind"], usage: "Controls for navigating through paginated data." },
      { id: "ui-popover", label: "Popover", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-popover" },
      { id: "ui-progress", label: "Progress", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-progress" },
      { id: "ui-radio", label: "Radio Group", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-radio-group" },
      { id: "ui-scroll-area", label: "Scroll Area", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-scroll-area" },
      { id: "ui-select", label: "Select", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-select" },
      { id: "ui-separator", label: "Separator", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-separator" },
      { id: "ui-sheet", label: "Sheet", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-dialog" },
      { id: "ui-skeleton", label: "Skeleton", stack: ["Tailwind"], usage: "Placeholder for loading states." },
      { id: "ui-slider", label: "Slider", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-slider" },
      { id: "ui-spinner", label: "Spinner", stack: ["Tailwind"], usage: "Animated loading icon." },
      { id: "ui-switch", label: "Switch", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-switch" },
      { id: "ui-table", label: "Table", stack: ["Tailwind"], usage: "Responsive data table component." },
      { id: "ui-tabs", label: "Tabs", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-tabs" },
      { id: "ui-toggle", label: "Toggle", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-toggle" },
      { id: "ui-tooltip", label: "Tooltip", stack: ["Radix UI", "Tailwind"], usage: "npm install @radix-ui/react-tooltip" },
    ],
  },
]

export const ALL_COMPONENT_IDS = COMPONENT_GROUPS.flatMap((g) => g.items.map((i) => i.id))

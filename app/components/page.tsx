"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ComponentsSidebar } from "@/components/layout/components-sidebar"
import { ComponentBlock } from "@/components/ui/component-block"
import { GlobalSearch } from "@/components/layout/global-search"

import { NavMinimal, NavCTA, NavCentered, FloatingDock, SidebarPro, PreviewNavigation } from "@/components/previews/preview-navigation"
import { HeaderBasic, HeaderBreadcrumb, HeaderDashboard, PreviewHeader } from "@/components/previews/preview-header"
import { FooterMinimal, FooterLinks, PreviewFooter } from "@/components/previews/preview-footer"
import { HeroCentered, HeroLeft, HeroKinetic, PreviewHero } from "@/components/previews/preview-hero"
import { PricingGrid, PreviewPricing } from "@/components/previews/preview-pricing"
import { StatCardVariant, ContentCardVariant, ProfileCardVariant, BentoGrid, Card3D, PreviewCards } from "@/components/previews/preview-cards"
import { ContactForm, SearchInput, SelectInput, PreviewForms } from "@/components/previews/preview-forms"
import { BadgesVariant, TagsVariant, StatusIndicators, PreviewBadges } from "@/components/previews/preview-badges"
import { AlertVariant, PreviewAlerts } from "@/components/previews/preview-alerts"

import { LoginMinimal } from "@/components/previews/auth/login-minimal"
import { LoginOAuth } from "@/components/previews/auth/login-oauth"
import { Register } from "@/components/previews/auth/register"
import { ForgotPassword } from "@/components/previews/auth/forgot-password"
import { OTPVerification } from "@/components/previews/auth/otp-verification"
import { ResetPassword } from "@/components/previews/auth/reset-password"
import { LoginSplit } from "@/components/previews/auth/login-split"

import { PreviewAccordion, AccordionSingle, AccordionMultiple } from "@/components/previews/shadcn/preview-accordion"
import { PreviewAlert, AlertDefault, AlertDestructive } from "@/components/previews/shadcn/preview-alert"
import { PreviewAvatar, AvatarImageVariant, AvatarFallbackVariant } from "@/components/previews/shadcn/preview-avatar"
import { PreviewBadge, BadgeDefault, BadgeSecondary, BadgeOutline, BadgeDestructive } from "@/components/previews/shadcn/preview-badge"
import { PreviewBreadcrumb, BreadcrumbDefault } from "@/components/previews/shadcn/preview-breadcrumb"
import { PreviewButton, ButtonDefault, ButtonSecondary, ButtonOutline, ButtonGhost, ButtonDestructive } from "@/components/previews/shadcn/preview-button"
import { PreviewCard, CardDefault } from "@/components/previews/shadcn/preview-card"
import { PreviewCheckbox, CheckboxDefault, CheckboxDisabled } from "@/components/previews/shadcn/preview-checkbox"
import { PreviewCollapsible, CollapsibleDefault } from "@/components/previews/shadcn/preview-collapsible"
import { PreviewDialog, DialogDefault } from "@/components/previews/shadcn/preview-dialog"
import { PreviewDropdown, DropdownDefault } from "@/components/previews/shadcn/preview-dropdown"
import { PreviewHoverCard, HoverCardDefault } from "@/components/previews/shadcn/preview-hover-card"
import { PreviewInput, InputDefault, InputFile, InputDisabled, TextareaDefault } from "@/components/previews/shadcn/preview-input"
import { PreviewPagination, PaginationDefault } from "@/components/previews/shadcn/preview-pagination"
import { PreviewPopover, PopoverDefault } from "@/components/previews/shadcn/preview-popover"
import { PreviewProgress, ProgressDemo, ProgressIndeterminate } from "@/components/previews/shadcn/preview-progress"
import { PreviewRadio, RadioGroupDemo, RadioGroupDisabled } from "@/components/previews/shadcn/preview-radio"
import { PreviewScrollArea, ScrollAreaDemo, ScrollAreaHorizontal } from "@/components/previews/shadcn/preview-scroll-area"
import { PreviewSelect, SelectDemo, SelectScrollable } from "@/components/previews/shadcn/preview-select"
import { PreviewSeparator, SeparatorDemo } from "@/components/previews/shadcn/preview-separator"
import { PreviewSheet, SheetDemo, SheetSide } from "@/components/previews/shadcn/preview-sheet"
import { PreviewSkeleton, SkeletonDemo, SkeletonCard } from "@/components/previews/shadcn/preview-skeleton"
import { PreviewSlider, SliderDemo, SliderRange } from "@/components/previews/shadcn/preview-slider"
import { PreviewSpinner, SpinnerDemo, SpinnerSizes } from "@/components/previews/shadcn/preview-spinner"
import { PreviewSwitch, SwitchDemo } from "@/components/previews/shadcn/preview-switch"
import { PreviewTable, TableDemo } from "@/components/previews/shadcn/preview-table"
import { PreviewTabs, TabsDemo } from "@/components/previews/shadcn/preview-tabs"
import { PreviewToggle, ToggleDemo, ToggleOutline, ToggleDisabled, ToggleWithText, ToggleGroupDemo } from "@/components/previews/shadcn/preview-toggle"
import { PreviewTooltip, TooltipDemo } from "@/components/previews/shadcn/preview-tooltip"

import { codes } from "@/lib/component-codes"
import { COMPONENT_GROUPS } from "@/lib/components-data"

interface Variant {
  id: string
  label: string
  component: React.ReactNode
  code: string
}

const c = (
  label: string, 
  description: string, 
  component: React.ReactNode, 
  code = "", 
  stack: string[] = [], 
  usage = "", 
  variants?: Variant[], 
  size?: "small" | "medium" | "large" | "full",
  align?: "top" | "center" | "bottom"
) => ({ label, description, component, code, stack, usage, variants, size, align })

const findComp = (id: string) => COMPONENT_GROUPS.flatMap(g => g.items).find(i => i.id === id)

const allSections: Record<string, { label: string; description: string; component: React.ReactNode; code: string; stack: string[]; usage: string; size?: "small" | "medium" | "large" | "full"; align?: "top" | "center" | "bottom"; variants?: Variant[] }> = {
  navigation:       c("Navigation",       "Top navigation bars with various layouts.",              <PreviewNavigation />, codes.navigation,       findComp("navigation")?.stack, findComp("navigation")?.usage, [
    { id: "nav-minimal",  label: "Minimal",  component: <NavMinimal />,  code: codes.navigation },
    { id: "nav-cta",      label: "With CTA", component: <NavCTA />,      code: codes.navigation_cta },
    { id: "nav-centered", label: "Centered", component: <NavCentered />, code: codes.navigation_centered },
    { id: "nav-dock",     label: "Floating Dock", component: <FloatingDock />, code: codes.navigation_dock },
    { id: "nav-sidebar",  label: "Sidebar Pro",   component: <SidebarPro />,   code: codes.navigation_sidebar },
  ], "full", "top"),
  header:           c("Header",           "Page headers, dashboard headers, breadcrumb variants.",  <PreviewHeader />,     codes.header,           findComp("header")?.stack,     findComp("header")?.usage, [
    { id: "header-basic",      label: "Basic",      component: <HeaderBasic />,      code: codes.header },
    { id: "header-breadcrumb", label: "Breadcrumb", component: <HeaderBreadcrumb />, code: codes.header_breadcrumb },
    { id: "header-dashboard",  label: "Dashboard",  component: <HeaderDashboard />,  code: codes.header_dashboard },
  ], "full", "top"),
  footer:           c("Footer",           "Minimal and full-featured footer layouts.",              <PreviewFooter />,     codes.footer,           findComp("footer")?.stack,     findComp("footer")?.usage, [
    { id: "footer-minimal", label: "Minimal", component: <FooterMinimal />, code: codes.footer },
    { id: "footer-links",   label: "Links",   component: <FooterLinks />,   code: codes.footer_links },
  ], "full", "bottom"),
  hero:             c("Hero Section",     "Landing page hero sections.",                            <PreviewHero />,       codes.hero,             findComp("hero")?.stack,       findComp("hero")?.usage, [
    { id: "hero-centered", label: "Centered", component: <HeroCentered />, code: codes.hero },
    { id: "hero-left",     label: "Left",     component: <HeroLeft />,     code: codes.hero_left },
    { id: "hero-kinetic",  label: "Kinetic Typography", component: <HeroKinetic />, code: codes.hero_kinetic },
  ], "large", "center"),
  pricing:          c("Pricing",          "Pricing card layouts with feature lists.",               <PreviewPricing />,    codes.pricing,          findComp("pricing")?.stack,    findComp("pricing")?.usage, [
    { id: "pricing-grid", label: "Standard Grid", component: <PricingGrid />, code: codes.pricing },
  ], "large", "center"),
  cards:            c("Cards",            "Stat cards, content cards, and profile cards.",          <PreviewCards />,      codes.cards,            findComp("cards")?.stack,      findComp("cards")?.usage, [
    { id: "cards-stats",   label: "Stats",   component: <StatCardVariant />,    code: codes.cards },
    { id: "cards-content", label: "Content", component: <ContentCardVariant />,  code: codes.cards_content },
    { id: "cards-profile", label: "Profile", component: <ProfileCardVariant />,  code: codes.cards_profile },
    { id: "cards-bento",   label: "Bento Grid", component: <BentoGrid />,        code: codes.cards_bento },
    { id: "cards-3d",      label: "3D Perspective", component: <Card3D />,       code: codes.cards_3d },
  ], "large", "center"),
  forms:            c("Forms",            "Contact forms, search inputs, selects, checkboxes.",     <PreviewForms />,      codes.forms,            findComp("forms")?.stack,      findComp("forms")?.usage, [
    { id: "forms-contact", label: "Contact", component: <ContactForm />, code: codes.forms },
    { id: "forms-search",  label: "Search",  component: <SearchInput />,  code: codes.forms_search },
    { id: "forms-select",  label: "Select",  component: <SelectInput />,  code: codes.forms_select },
  ], "medium", "center"),
  badges:           c("Badges & Tags",    "Status badges, tags, and indicator dots.",               <PreviewBadges />,     codes.badges,           findComp("badges")?.stack,     findComp("badges")?.usage, [
    { id: "badges-basic",  label: "Badges",  component: <BadgesVariant />,    code: codes.badges },
    { id: "badges-tags",   label: "Tags",    component: <TagsVariant />,      code: codes.badges_tags },
    { id: "badges-status", label: "Status",  component: <StatusIndicators />, code: codes.badges_status },
  ], "small", "center"),
  alerts:           c("Alerts",           "Info, success, warning, and error alert banners.",       <PreviewAlerts />,     codes.alerts,           findComp("alerts")?.stack,     findComp("alerts")?.usage, [
    { id: "alerts-basic",  label: "Alerts",  component: <AlertVariant />,     code: codes.alerts },
  ], "medium", "center"),
  "auth-login":     c("Login",            "Various login form styles and layouts.",                 <LoginMinimal />,      codes["auth-login"],    findComp("auth-login")?.stack, findComp("auth-login")?.usage, [
    { id: "login-minimal", label: "Minimalist", component: <LoginMinimal />, code: codes["auth-login"] || "" },
    { id: "login-oauth",   label: "OAuth Social", component: <LoginOAuth />,   code: codes["auth-oauth"] || "" },
    { id: "login-split",   label: "Split Screen", component: <LoginSplit />,   code: codes["auth-split"] || "" },
  ], "medium", "center"),
  "auth-register":  c("Registration",     "Full featured registration forms.",                      <Register />,          codes["auth-register"], findComp("auth-register")?.stack, findComp("auth-register")?.usage, [
    { id: "register-default", label: "Standard", component: <Register />, code: codes["auth-register"] || "" },
  ], "medium", "center"),
  "auth-forgot":    c("Forgot Password",  "Send a password reset link via email.",                 <ForgotPassword />,    codes["auth-forgot"],   findComp("auth-forgot")?.stack, findComp("auth-forgot")?.usage, [
    { id: "forgot-default", label: "Standard", component: <ForgotPassword />, code: codes["auth-forgot"] || "" },
  ], "medium", "center"),
  "auth-otp":       c("OTP Verification", "6-digit code verification input.",                      <OTPVerification />,   codes["auth-otp"],      findComp("auth-otp")?.stack, findComp("auth-otp")?.usage, [
    { id: "otp-default", label: "Standard", component: <OTPVerification />, code: codes["auth-otp"] || "" },
  ], "medium", "center"),
  "auth-reset":     c("Reset Password",   "New password form with strength indicator.",            <ResetPassword />,     codes["auth-reset"],    findComp("auth-reset")?.stack, findComp("auth-reset")?.usage, [
    { id: "reset-default", label: "Standard", component: <ResetPassword />, code: codes["auth-reset"] || "" },
  ], "medium", "center"),
  "ui-accordion":   c("Accordion",        "Vertically stacked collapsible sections.",              <PreviewAccordion />,  codes["ui-accordion"]  || "", findComp("ui-accordion")?.stack, findComp("ui-accordion")?.usage, [
    { id: "acc-all", label: "All Variants", component: <PreviewAccordion />, code: codes["ui-accordion"] || "" },
    { id: "acc-single", label: "Single", component: <AccordionSingle />, code: `<Accordion type="single" collapsible>...</Accordion>` },
    { id: "acc-multiple", label: "Multiple", component: <AccordionMultiple />, code: `<Accordion type="multiple">...</Accordion>` },
  ], "medium", "center"),
  "ui-alert":       c("Alert",            "Displays a callout for user attention.",                <PreviewAlert />,      codes["ui-alert"]      || "", findComp("ui-alert")?.stack, findComp("ui-alert")?.usage, [
    { id: "alert-all", label: "All Variants", component: <PreviewAlert />, code: codes["ui-alert"] || "" },
    { id: "alert-default", label: "Default", component: <AlertDefault />, code: `<Alert>\n  <AlertTitle>Heads up!</AlertTitle>\n</Alert>` },
    { id: "alert-destructive", label: "Destructive", component: <AlertDestructive />, code: `<Alert variant="destructive">\n  <AlertTitle>Error</AlertTitle>\n</Alert>` },
  ], "medium", "center"),
  "ui-avatar":      c("Avatar",           "An image element with a fallback for user initials.",   <PreviewAvatar />,     codes["ui-avatar"]     || "", findComp("ui-avatar")?.stack, findComp("ui-avatar")?.usage, [
    { id: "av-all", label: "All Variants", component: <PreviewAvatar />, code: codes["ui-avatar"] || "" },
    { id: "av-image", label: "With Image", component: <AvatarImageVariant />, code: `<Avatar>\n  <AvatarImage src="..." />\n  <AvatarFallback>JD</AvatarFallback>\n</Avatar>` },
    { id: "av-fallback", label: "Fallback", component: <AvatarFallbackVariant />, code: `<Avatar>\n  <AvatarFallback>AB</AvatarFallback>\n</Avatar>` },
  ], "small", "center"),
  "ui-badge":       c("Badge",            "Displays a badge or a component that looks like one.",  <PreviewBadge />,      codes["ui-badge"]      || "", findComp("ui-badge")?.stack, findComp("ui-badge")?.usage, [
    { id: "badge-all", label: "All Variants", component: <PreviewBadge />, code: codes["ui-badge"] || "" },
    { id: "badge-default", label: "Default", component: <BadgeDefault />, code: `<Badge>Default</Badge>` },
    { id: "badge-secondary", label: "Secondary", component: <BadgeSecondary />, code: `<Badge variant="secondary">Secondary</Badge>` },
    { id: "badge-outline", label: "Outline", component: <BadgeOutline />, code: `<Badge variant="outline">Outline</Badge>` },
    { id: "badge-destructive", label: "Destructive", component: <BadgeDestructive />, code: `<Badge variant="destructive">Destructive</Badge>` },
  ], "small", "center"),
  "ui-breadcrumb":  c("Breadcrumb",       "Displays the path to the current resource.",            <PreviewBreadcrumb />, codes["ui-breadcrumb"] || "", findComp("ui-breadcrumb")?.stack, findComp("ui-breadcrumb")?.usage, [
    { id: "bc-all", label: "All Variants", component: <PreviewBreadcrumb />, code: codes["ui-breadcrumb"] || "" },
    { id: "bc-default", label: "Default", component: <BreadcrumbDefault />, code: `<Breadcrumb>\n  <BreadcrumbList>...</BreadcrumbList>\n</Breadcrumb>` },
  ], "medium", "center"),
  "ui-button":      c("Button",           "Displays a button or a component that looks like one.", <PreviewButton />,     codes["ui-button"]     || "", findComp("ui-button")?.stack, findComp("ui-button")?.usage, [
    { id: "btn-all", label: "All Variants", component: <PreviewButton />, code: codes["ui-button"] || "" },
    { id: "btn-default", label: "Default", component: <ButtonDefault />, code: `<Button>Default</Button>` },
    { id: "btn-secondary", label: "Secondary", component: <ButtonSecondary />, code: `<Button variant="secondary">Secondary</Button>` },
    { id: "btn-outline", label: "Outline", component: <ButtonOutline />, code: `<Button variant="outline">Outline</Button>` },
    { id: "btn-ghost", label: "Ghost", component: <ButtonGhost />, code: `<Button variant="ghost">Ghost</Button>` },
    { id: "btn-destructive", label: "Destructive", component: <ButtonDestructive />, code: `<Button variant="destructive">Destructive</Button>` },
  ], "small", "center"),
  "ui-card":        c("Card",             "Displays a card with header, content, and footer.",     <PreviewCard />,       codes["ui-card"]       || "", findComp("ui-card")?.stack, findComp("ui-card")?.usage, [
    { id: "card-all", label: "All Variants", component: <PreviewCard />, code: codes["ui-card"] || "" },
    { id: "card-default", label: "Default", component: <CardDefault />, code: `<Card>\n  <CardHeader>...</CardHeader>\n  <CardContent>...</CardContent>\n</Card>` },
  ], "medium", "center"),
  "ui-checkbox":    c("Checkbox",         "A control that allows the user to toggle.",             <PreviewCheckbox />,   codes["ui-checkbox"]   || "", findComp("ui-checkbox")?.stack, findComp("ui-checkbox")?.usage, [
    { id: "cb-all", label: "All Variants", component: <PreviewCheckbox />, code: codes["ui-checkbox"] || "" },
    { id: "cb-default", label: "Default", component: <CheckboxDefault />, code: `<Checkbox id="terms" />` },
    { id: "cb-disabled", label: "Disabled", component: <CheckboxDisabled />, code: `<Checkbox id="terms" disabled />` },
  ], "small", "center"),
  "ui-collapsible": c("Collapsible",      "An interactive component which expands/collapses.",     <PreviewCollapsible />,codes["ui-collapsible"]|| "", findComp("ui-collapsible")?.stack, findComp("ui-collapsible")?.usage, [
    { id: "coll-all", label: "All Variants", component: <PreviewCollapsible />, code: codes["ui-collapsible"] || "" },
    { id: "coll-default", label: "Default", component: <CollapsibleDefault />, code: `<Collapsible>...</Collapsible>` },
  ], "medium", "center"),
  "ui-dialog":      c("Dialog",           "A window overlaid on the primary window.",              <PreviewDialog />,     codes["ui-dialog"]     || "", findComp("ui-dialog")?.stack, findComp("ui-dialog")?.usage, [
    { id: "dial-all", label: "All Variants", component: <PreviewDialog />, code: codes["ui-dialog"] || "" },
    { id: "dial-default", label: "Default", component: <DialogDefault />, code: `<Dialog>...</Dialog>` },
  ], "medium", "center"),
  "ui-dropdown":    c("Dropdown Menu",    "Displays a menu triggered by a button.",                <PreviewDropdown />,   codes["ui-dropdown"]   || "", findComp("ui-dropdown")?.stack, findComp("ui-dropdown")?.usage, [
    { id: "dd-all", label: "All Variants", component: <PreviewDropdown />, code: codes["ui-dropdown"] || "" },
    { id: "dd-default", label: "Default", component: <DropdownDefault />, code: `<DropdownMenu>...</DropdownMenu>` },
  ], "small", "center"),
  "ui-hover-card":  c("Hover Card",       "Preview content available behind a link.",              <PreviewHoverCard />,  codes["ui-hover-card"] || "", findComp("ui-hover-card")?.stack, findComp("ui-hover-card")?.usage, [
    { id: "hc-all", label: "All Variants", component: <PreviewHoverCard />, code: codes["ui-hover-card"] || "" },
    { id: "hc-default", label: "Default", component: <HoverCardDefault />, code: `<HoverCard>...</HoverCard>` },
  ], "small", "center"),
  "ui-input":       c("Input & Textarea", "Displays a form input field or textarea.",              <PreviewInput />,      codes["ui-input"]      || "", findComp("ui-input")?.stack, findComp("ui-input")?.usage, [
    { id: "input-all", label: "All Variants", component: <PreviewInput />, code: codes["ui-input"] || "" },
    { id: "input-default", label: "Input", component: <InputDefault />, code: `<Input type="email" />` },
    { id: "input-file", label: "File Input", component: <InputFile />, code: `<Input type="file" />` },
    { id: "input-disabled", label: "Disabled", component: <InputDisabled />, code: `<Input disabled />` },
    { id: "textarea-default", label: "Textarea", component: <TextareaDefault />, code: `<Textarea />` },
  ], "medium", "center"),
  "ui-pagination":  c("Pagination",       "Pagination with page navigation.",                      <PreviewPagination />, codes["ui-pagination"] || "", findComp("ui-pagination")?.stack, findComp("ui-pagination")?.usage, [
    { id: "pag-all", label: "All Variants", component: <PreviewPagination />, code: codes["ui-pagination"] || "" },
    { id: "pag-default", label: "Default", component: <PaginationDefault />, code: `<Pagination>...</Pagination>` },
  ], "medium", "center"),
  "ui-popover":     c("Popover",          "Displays rich content in a portal.",                    <PreviewPopover />,    codes["ui-popover"]    || "", findComp("ui-popover")?.stack, findComp("ui-popover")?.usage, [
    { id: "pop-all", label: "All Variants", component: <PreviewPopover />, code: codes["ui-popover"] || "" },
    { id: "pop-default", label: "Default", component: <PopoverDefault />, code: `<Popover>...</Popover>` },
  ], "small", "center"),
  "ui-progress":    c("Progress",         "Displays an indicator showing task completion.",        <PreviewProgress />,   codes["ui-progress"]   || "", findComp("ui-progress")?.stack, findComp("ui-progress")?.usage, [
    { id: "prog-all", label: "All Variants", component: <PreviewProgress />, code: codes["ui-progress"] || "" },
    { id: "prog-default", label: "Default", component: <ProgressDemo />, code: `<Progress value={33} />` },
    { id: "prog-indet", label: "Indeterminate", component: <ProgressIndeterminate />, code: `<Progress />` },
  ], "medium", "center"),
  "ui-radio":       c("Radio Group",      "A set of checkable buttons — only one can be checked.", <PreviewRadio />,      codes["ui-radio"]      || "", findComp("ui-radio")?.stack, findComp("ui-radio")?.usage, [
    { id: "radio-all", label: "All Variants", component: <PreviewRadio />, code: codes["ui-radio"] || "" },
    { id: "radio-demo", label: "Default", component: <RadioGroupDemo />, code: `<RadioGroup>...</RadioGroup>` },
    { id: "radio-disabled", label: "Disabled", component: <RadioGroupDisabled />, code: `<RadioGroup disabled>...</RadioGroup>` },
  ], "small", "center"),
  "ui-scroll-area": c("Scroll Area",      "Augments native scroll functionality.",                 <PreviewScrollArea />, codes["ui-scroll-area"]|| "", findComp("ui-scroll-area")?.stack, findComp("ui-scroll-area")?.usage, [
    { id: "sa-all", label: "All Variants", component: <PreviewScrollArea />, code: codes["ui-scroll-area"] || "" },
    { id: "sa-demo", label: "Vertical", component: <ScrollAreaDemo />, code: `<ScrollArea className="h-72">...</ScrollArea>` },
    { id: "sa-horiz", label: "Horizontal", component: <ScrollAreaHorizontal />, code: `<ScrollArea orientation="horizontal">...</ScrollArea>` },
  ], "small", "center"),
  "ui-select":      c("Select",           "Displays a list of options for the user to pick from.", <PreviewSelect />,     codes["ui-select"]     || "", findComp("ui-select")?.stack, findComp("ui-select")?.usage, [
    { id: "sel-all", label: "All Variants", component: <PreviewSelect />, code: codes["ui-select"] || "" },
    { id: "sel-demo", label: "Default", component: <SelectDemo />, code: `<Select>...</Select>` },
    { id: "sel-scroll", label: "Scrollable", component: <SelectScrollable />, code: `<SelectContent>...</SelectContent>` },
  ], "medium", "center"),
  "ui-separator":   c("Separator",        "Visually or semantically separates content.",           <PreviewSeparator />,  codes["ui-separator"]  || "", findComp("ui-separator")?.stack, findComp("ui-separator")?.usage, [
    { id: "sep-all", label: "All Variants", component: <PreviewSeparator />, code: codes["ui-separator"] || "" },
    { id: "sep-demo", label: "Default", component: <SeparatorDemo />, code: `<Separator />` },
  ], "small", "center"),
  "ui-sheet":       c("Sheet",            "Extends the Dialog component to display from any side.",<PreviewSheet />,      codes["ui-sheet"]      || "", findComp("ui-sheet")?.stack, findComp("ui-sheet")?.usage, [
    { id: "sheet-all", label: "All Variants", component: <PreviewSheet />, code: codes["ui-sheet"] || "" },
    { id: "sheet-demo", label: "Default", component: <SheetDemo />, code: `<Sheet>...</Sheet>` },
    { id: "sheet-side", label: "Sides", component: <SheetSide />, code: `<Sheet side="right">...</Sheet>` },
  ], "large", "center"),
  "ui-skeleton":    c("Skeleton",         "Placeholder while content is loading.",                 <PreviewSkeleton />,   codes["ui-skeleton"]   || "", findComp("ui-skeleton")?.stack, findComp("ui-skeleton")?.usage, [
    { id: "sk-all", label: "All Variants", component: <PreviewSkeleton />, code: codes["ui-skeleton"] || "" },
    { id: "sk-demo", label: "Default", component: <SkeletonDemo />, code: `<Skeleton className="h-4 w-full" />` },
    { id: "sk-card", label: "Card", component: <SkeletonCard />, code: `<div className="space-y-2">\n  <Skeleton className="h-4 w-[250px]" />\n</div>` },
  ], "medium", "center"),
  "ui-slider":      c("Slider",           "An input where the user selects a value from a range.", <PreviewSlider />,     codes["ui-slider"]     || "", findComp("ui-slider")?.stack, findComp("ui-slider")?.usage, [
    { id: "sl-all", label: "All Variants", component: <PreviewSlider />, code: codes["ui-slider"] || "" },
    { id: "sl-demo", label: "Default", component: <SliderDemo />, code: `<Slider defaultValue={[33]} />` },
    { id: "sl-range", label: "Range", component: <SliderRange />, code: `<Slider defaultValue={[20, 80]} />` },
  ], "medium", "center"),
  "ui-spinner":     c("Spinner",          "Displays an animated loading indicator.",               <PreviewSpinner />,    codes["ui-spinner"]    || "", findComp("ui-spinner")?.stack, findComp("ui-spinner")?.usage, [
    { id: "spin-all", label: "All Variants", component: <PreviewSpinner />, code: codes["ui-spinner"] || "" },
    { id: "spin-demo", label: "Default", component: <SpinnerDemo />, code: `<Spinner />` },
    { id: "spin-sizes", label: "Sizes", component: <SpinnerSizes />, code: `<Spinner size="sm" />\n<Spinner />\n<Spinner size="lg" />` },
  ], "small", "center"),
  "ui-switch":      c("Switch",           "A control that allows the user to toggle between states.", <PreviewSwitch />,  codes["ui-switch"]     || "", findComp("ui-switch")?.stack, findComp("ui-switch")?.usage, [
    { id: "sw-all", label: "All Variants", component: <PreviewSwitch />, code: codes["ui-switch"] || "" },
    { id: "sw-demo", label: "Default", component: <SwitchDemo />, code: `<Switch />` },
  ], "small", "center"),
  "ui-table":       c("Table",            "A responsive table component.",                         <PreviewTable />,      codes["ui-table"]      || "", findComp("ui-table")?.stack, findComp("ui-table")?.usage, [
    { id: "tab-all", label: "All Variants", component: <PreviewTable />, code: codes["ui-table"] || "" },
    { id: "tab-demo", label: "Default", component: <TableDemo />, code: `<Table>...</Table>` },
  ], "large", "center"),
  "ui-tabs":        c("Tabs",             "A set of layered sections of content.",                 <PreviewTabs />,       codes["ui-tabs"]       || "", findComp("ui-tabs")?.stack, findComp("ui-tabs")?.usage, [
    { id: "tabs-all", label: "All Variants", component: <PreviewTabs />, code: codes["ui-tabs"] || "" },
    { id: "tabs-demo", label: "Default", component: <TabsDemo />, code: `<Tabs>...</Tabs>` },
  ], "medium", "center"),
  "ui-toggle":      c("Toggle",           "A two-state button that can be on or off.",             <PreviewToggle />,     codes["ui-toggle"]     || "", findComp("ui-toggle")?.stack, findComp("ui-toggle")?.usage, [
    { id: "tgl-all", label: "All Variants", component: <PreviewToggle />, code: codes["ui-toggle"] || "" },
    { id: "tgl-demo", label: "Default", component: <ToggleDemo />, code: `<Toggle>Bold</Toggle>` },
    { id: "tgl-outline", label: "Outline", component: <ToggleOutline />, code: `<Toggle variant="outline">Italic</Toggle>` },
    { id: "tgl-group", label: "Group", component: <ToggleGroupDemo />, code: `<ToggleGroup type="multiple">...</ToggleGroup>` },
  ], "small", "center"),
  "ui-tooltip":     c("Tooltip",          "A popup that displays information related to an element.", <PreviewTooltip />, codes["ui-tooltip"]    || "", findComp("ui-tooltip")?.stack, findComp("ui-tooltip")?.usage, [
    { id: "tt-all", label: "All Variants", component: <PreviewTooltip />, code: codes["ui-tooltip"] || "" },
    { id: "tt-demo", label: "Default", component: <TooltipDemo />, code: `<Tooltip>...</Tooltip>` },
  ], "small", "center"),
}

export default function ComponentsPage() {
...
          <div className="space-y-40">
            <ComponentBlock
              title={current.label}
              description={current.description}
              preview={current.component}
              code={current.code}
              variants={current.variants}
              stack={current.stack}
              usage={current.usage}
              size={current.size}
              align={current.align}
            />
          </div>
...
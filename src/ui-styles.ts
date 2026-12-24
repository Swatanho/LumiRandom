export const LUMI_RANDOM_STYLES = `
/* Position the landing_header Spindle mount directly beside the top-left "Lumiverse" brand block
   while keeping Lumiverse's right-hand header actions pinned to the far right. */
header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap) {
  justify-content: flex-start;
}

header[data-component="LandingPageHeader"] > [data-spindle-mount-point="landing_header"]:has(> .lumi-random-wrap) {
  order: 1;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap) > :nth-child(2) {
  order: 2;
  margin-left: auto;
}

header[data-component="LandingPageHeader"]:has(> [data-spindle-mount-point="landing_header"] > .lumi-random-wrap)
  > [data-spindle-mount-point="landing_header"]:not(:has(> .lumi-random-wrap)) {
  order: 3;
}

.lumi-random-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.lumi-random-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  border-radius: 999px;
  background: var(--lumiverse-primary-010, rgba(139, 95, 199, 0.12));
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.12));
  color: var(--lumiverse-text-muted, rgba(255, 255, 255, 0.76));
  font-family: inherit;
  font-size: calc(12px * var(--lumiverse-font-scale, 1));
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0.01em;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition:
    color var(--lumiverse-transition-fast, 140ms ease),
    border-color var(--lumiverse-transition-fast, 140ms ease),
    background var(--lumiverse-transition-fast, 140ms ease),
    transform 120ms ease;
}

.lumi-random-btn:hover,
.lumi-random-btn:focus-visible,
.lumi-random-btn[aria-expanded="true"] {
  color: var(--lumiverse-text, #ffffff);
  border-color: var(--lumiverse-primary-050, rgba(139, 95, 199, 0.5));
  background: var(--lumiverse-primary-015, rgba(139, 95, 199, 0.18));
  outline: none;
}

.lumi-random-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.lumi-random-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.lumi-random-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  opacity: 0.78;
  transition:
    opacity var(--lumiverse-transition-fast, 140ms ease),
    color var(--lumiverse-transition-fast, 140ms ease),
    transform 240ms ease;
}

.lumi-random-btn:hover .lumi-random-icon,
.lumi-random-btn:focus-visible .lumi-random-icon,
.lumi-random-btn[aria-expanded="true"] .lumi-random-icon {
  opacity: 1;
  color: var(--lumiverse-primary, #8b5fc7);
}

.lumi-random-btn[data-loading="true"] .lumi-random-icon {
  opacity: 1;
  color: var(--lumiverse-primary, #8b5fc7);
  animation: lumi-random-spin 0.75s linear infinite;
}

.lumi-random-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  opacity: 0.65;
  transition: transform 160ms ease, opacity 140ms ease;
}

.lumi-random-btn[aria-expanded="true"] .lumi-random-chevron {
  transform: rotate(180deg);
  opacity: 0.95;
}

.lumi-random-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 40;
  min-width: 260px;
  max-width: min(320px, calc(100vw - 24px));
  padding: 4px;
  border-radius: 12px;
  background: var(--lumiverse-bg-elevated, var(--lumiverse-bg, #181824));
  border: 1px solid var(--lumiverse-border, rgba(255, 255, 255, 0.14));
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.36);
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: lumi-random-menu-in 120ms cubic-bezier(0.16, 1, 0.3, 1);
}

.lumi-random-menu[hidden] {
  display: none !important;
}

.lumi-random-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--lumiverse-text, #ffffff);
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background var(--lumiverse-transition-fast, 140ms ease);
}

.lumi-random-item:hover,
.lumi-random-item:focus-visible {
  background: var(--lumiverse-primary-015, rgba(139, 95, 199, 0.18));
  outline: none;
}

.lumi-random-item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  flex-shrink: 0;
  color: var(--lumiverse-primary, #8b5fc7);
  opacity: 0.9;
}

.lumi-random-item-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.lumi-random-item-title {
  font-size: calc(12px * var(--lumiverse-font-scale, 1));
  font-weight: 600;
  line-height: 1.25;
  color: var(--lumiverse-text, #ffffff);
}

.lumi-random-item-hint {
  font-size: calc(11px * var(--lumiverse-font-scale, 1));
  line-height: 1.35;
  color: var(--lumiverse-text-muted, rgba(255, 255, 255, 0.65));
}

@media (max-width: 540px) {
  .lumi-random-btn {
    padding: 6px 10px;
    gap: 5px;
  }
}

@keyframes lumi-random-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes lumi-random-menu-in {
  from {
    opacity: 0;
    transform: translateY(-4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
`;

import { createGlobalStyle } from 'styled-components'

/** Shared workspace treatment, including legacy Ant controls and the form editor. */
export const WorkspaceStyle = createGlobalStyle`
  .admin.admin {
    --omf-color-slate-100: var(--omf-colors-slate-100);
    --omf-color-slate-700: var(--omf-colors-slate-700);
    --omf-font-mono: var(--omf-typography-fontFamily-mono);
    --omf-typography-fontSize-md: var(--omf-typography-fontSize-base);
    --omf-border: var(--omf-colors-border);
    --omf-color-primary-50: var(--omf-colors-primary-50);
    --omf-color-primary-100: var(--omf-colors-primary-100);
    --omf-color-primary-200: var(--omf-colors-primary-200);
    --omf-color-primary-300: var(--omf-colors-primary-300);
    --omf-color-primary-400: var(--omf-colors-primary-400);
    --omf-color-primary-500: var(--omf-colors-primary-500);
    --omf-color-primary-600: var(--omf-colors-primary-600);
    --omf-color-primary-700: var(--omf-colors-primary-700);
    --omf-color-primary-800: var(--omf-colors-primary-800);
    --omf-color-primary-900: var(--omf-colors-primary-900);
    --omf-color-primary-950: var(--omf-colors-primary-950);
    --omf-color-text-primary: var(--omf-colors-text-primary);
    --omf-color-text-secondary: var(--omf-colors-text-secondary);
    --omf-color-text-muted: var(--omf-colors-text-muted);
    --omf-color-text-inverse: var(--omf-colors-text-inverse);
    --omf-color-border: var(--omf-colors-border);
    --omf-color-border-muted: var(--omf-colors-border-muted);
    --omf-color-border-strong: var(--omf-colors-border-strong);
    --omf-color-surface: var(--omf-colors-background-primary);
    --omf-color-surface-secondary: var(--omf-colors-background-secondary);
    --omf-color-surface-tertiary: var(--omf-colors-background-tertiary);
    --omf-color-status-success: var(--omf-colors-semantic-success-DEFAULT);
    --omf-color-status-warning: var(--omf-colors-semantic-warning-DEFAULT);
    --omf-color-status-error: var(--omf-colors-semantic-error-DEFAULT);
    --omf-color-status-info: var(--omf-colors-semantic-info-DEFAULT);
    --omf-radius-sm: var(--omf-borderRadius-sm);
    --omf-radius-md: var(--omf-borderRadius-md);
    --omf-radius-lg: var(--omf-borderRadius-lg);
    --omf-radius-xl: var(--omf-borderRadius-xl);
    --omf-radius-2xl: var(--omf-borderRadius-2xl);
    --omf-radius-full: var(--omf-borderRadius-full);
    --omf-shadow-sm: var(--omf-shadows-sm);
    --omf-shadow-md: var(--omf-shadows-md);
    --omf-shadow-lg: var(--omf-shadows-lg);
    --omf-shadow-xl: var(--omf-shadows-xl);
    --omf-transition: var(--omf-transitions-DEFAULT);
    --omf-transition-fast: var(--omf-transitions-fast);
    --omf-gradient: var(--omf-gradients-primary);
    --omf-gradient-text: var(--omf-gradients-primary);
    --omf-shadow: var(--omf-shadows-sm);
    --omf-colors-text-primary: #29272f;
    --omf-colors-text-secondary: #68616f;
    --omf-colors-text-muted: #79717f;
    --omf-colors-background-primary: #ffffff;
    --omf-colors-background-secondary: #faf8fb;
    --omf-colors-background-tertiary: #f2edf5;
    --omf-colors-border: #e9e3ec;
    --omf-colors-border-muted: #f2edf5;
    --omf-colors-border-strong: #cdc1d4;
    --omf-colors-primary-50: #f5edf8;
    --omf-colors-primary-100: #ebdbf1;
    --omf-colors-primary-200: #dbc2e6;
    --omf-colors-primary-300: #c5a3d3;
    --omf-colors-primary-500: #80618e;
    --omf-colors-primary-600: #554060;
    --omf-colors-primary-700: #45324f;
    --omf-colors-primary-800: #36253f;
    --omf-colors-primary-900: #29272f;
    --omf-gradients-primary: linear-gradient(135deg, #45324f, #29272f);
    --omf-shadows-sm: 0 2px 5px #29272f04;
    --omf-shadows-md: 0 12px 35px -22px #45324f30;
    color: var(--omf-colors-text-primary);
  }
  [data-theme='dark'] .admin.admin {
    --omf-colors-text-primary: #f4eff7;
    --omf-colors-text-secondary: #ccc1d3;
    --omf-colors-text-muted: #aca0b5;
    --omf-colors-background-primary: #28232e;
    --omf-colors-background-secondary: #1e1a23;
    --omf-colors-background-tertiary: #37303f;
    --omf-colors-border: #43394c;
    --omf-colors-border-muted: #342c3c;
    --omf-colors-border-strong: #786486;
    --omf-colors-primary-50: #392d43;
    --omf-colors-primary-100: #493755;
    --omf-colors-primary-600: #c9a8dc;
    --omf-colors-primary-700: #dec7eb;
  }
  .admin.admin h1 { font-size: clamp(27px, 3vw, 38px); letter-spacing: -1.3px; line-height: 1.2; }
  .admin.admin a, .admin.admin button, .admin.admin input { transition: background .18s, border-color .18s, box-shadow .18s; }
  .admin.admin :focus-visible { outline: 3px solid #bd96cf; outline-offset: 3px; }
  .admin.admin .ant-input, .admin.admin .ant-input-affix-wrapper, .admin.admin .ant-select-selector,
  .admin.admin .ant-input-number { border-radius: 10px !important; border-color: var(--omf-color-border) !important; }
  .admin.admin .ant-input, .admin.admin .ant-input-affix-wrapper { min-height: 42px; }
  .admin.admin .ant-input-affix-wrapper .ant-input { min-height: 0; }
  .admin.admin .ant-form-item-label > label { font-weight: 500; font-size: 13px; }
  .admin.admin .ant-btn { border-radius: 10px; box-shadow: none; }
  .admin.admin .ant-btn-primary { background: #45324f; border-color: #45324f; color: white; }
  .admin.admin .ant-card { border-radius: 18px; border-color: var(--omf-color-border); overflow: hidden; }
  .admin.admin .ant-card-head { border-color: var(--omf-color-border); }
  .admin.admin .ant-table { background: var(--omf-color-surface); }
  .admin.admin .ant-menu-inline .ant-menu-item::after { display: none; }
  .admin.admin .ant-menu-item-selected { font-weight: 700 !important; }
  .admin.admin .ant-menu-item { height: 46px; display: flex; align-items: center; }
  .admin.admin .welcome, .admin.admin .workspace-heading {
    padding: clamp(24px, 3vw, 38px); border: 1px solid var(--omf-color-border);
    border-radius: 22px; background: var(--omf-color-surface);
    position: relative; overflow: hidden;
  }
  .admin.admin .welcome { background: linear-gradient(115deg, var(--omf-color-surface) 45%, var(--omf-color-primary-50)); }
  .admin.admin .overline { color: var(--omf-color-primary-600); }
  .admin.admin .primary-action { background: #29272f; border-radius: 11px; padding: 14px 20px; }
  .admin.admin .primary-action:hover { background: #45324f; box-shadow: 0 5px 0 #efd8e7; }
  .admin.admin .stat { border-radius: 18px; padding: 25px; box-shadow: 0 3px 0 #29272f03; }
  .admin.admin .stat:nth-child(2) .stat-label svg { background: #fcecf3; color: #935b75; }
  .admin.admin .stat:nth-child(3) .stat-label svg { background: #edf2e4; color: #5d704a; }
  .admin.admin .stat strong { font-size: 42px; letter-spacing: -2px; }
  .admin.admin .panel { border-radius: 20px; }
  .admin.admin .guide { border-radius: 20px; background: #f2e8f6; border-color: #e5d6ed; padding: 30px; }
  .admin.admin .guide h2 { color: #45324f; font-size: 29px; }
  .admin.admin .guide p, .admin.admin .guide ol { color: #75627e; font-size: 13px; }
  .admin.admin .guide > span, .admin.admin .guide a { color: #694a7b; }
  .admin.admin .guide .tip { border-color: #dccce5; }
  .admin.admin .workspace-tools { background: var(--omf-color-surface); padding: 16px; border: 1px solid var(--omf-color-border); border-radius: 16px; margin-top: 0; }
  .admin.admin .form-card { border-radius: 20px; transition: box-shadow .2s, transform .2s; }
  .admin.admin .form-card:hover { box-shadow: 0 12px 28px #45324f12; transform: translateY(-3px); }
  .admin.admin .card-body h2 a { color: var(--omf-color-text-primary); }
  .admin.admin .panel-heading a { color: var(--omf-color-primary-600); }
  .admin.admin .card-art { min-height: 150px; background: linear-gradient(135deg, var(--omf-color-primary-50), var(--omf-color-surface)); }
  .admin.admin .form-card:nth-child(3n+2) .card-art { background: #fceef4; color: #93637b; }
  .admin.admin .form-card:nth-child(3n+3) .card-art { background: #edf2e5; color: #667953; }
  .admin.admin .empty { background: var(--omf-color-surface); border: 1px dashed var(--omf-color-border-strong); border-radius: 20px; }
  .admin.admin .empty-icon { background: var(--omf-color-primary-50); color: var(--omf-color-primary-600); }
  .admin.admin .builder-toolbar { background: var(--omf-color-surface); border: 1px solid var(--omf-color-border); border-radius: 18px; padding: 24px; }
  .admin.admin .editor-field-card { border: 1px solid var(--omf-color-border); border-radius: 16px; }
  .admin.admin .editor-panel { background: var(--omf-color-surface); padding: 20px; border: 1px solid var(--omf-color-border); border-radius: 18px; }
  .admin.admin .creation-form { background: var(--omf-color-surface); padding: 28px; border: 1px solid var(--omf-color-border); border-radius: 18px; }
  @media(max-width: 767px) {
    .admin.admin .welcome, .admin.admin .workspace-heading { padding: 24px 20px; }
    .admin.admin .primary-action { justify-content: center; }
    .admin.admin .editor-panel, .admin.admin .creation-form { padding: 16px; }
  }
`

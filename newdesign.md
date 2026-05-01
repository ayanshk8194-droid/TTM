# Team Task Manager — UI Design Prompt

> Use this prompt with v0.dev, Bolt.new, Lovable, Cursor, or hand it to a developer as a design spec.

---

## Overview

Build a full-stack **Team Task Manager** web application UI. The design should feel clean,
professional, and production-grade — inspired by tools like Linear and Notion. Use a
**white/light surface aesthetic** with a **teal (#1D9E75) primary accent**. No purple gradients.
No loud backgrounds. Everything should feel native, calm, and focused.

---

## Layout Structure

The app shell is a **three-column layout** with a fixed height (full viewport):

- **Left**: Fixed sidebar, 200px wide
- **Center**: Main content area, flex-grow
- **Right**: Contextual panel, 220px wide

All three columns sit inside a single shell div with a light gray background (`#F5F5F3`),
a subtle 0.5px border, and rounded corners.

---

## Left Sidebar

Background: white. Right border: 0.5px solid, very faint.

### Top section — Logo
- A small 24×24 teal rounded square icon containing a 2×2 grid of white squares (dashboard icon)
- Next to it: app name "TaskFlow" in 13px medium weight

### Navigation links (labeled "Workspace")
- Icons are 14px, labels are 13px
- Items: Board, Dashboard, My Tasks, Team
- Active item: light teal background (`#E1F5EE`), teal text (`#0F6E56`), small filled teal dot on the right edge
- Inactive items: muted gray text

### Projects list (bottom of sidebar)
- Each project has an 8×8 colored square dot and a 12px project name
- Colors: teal for active project, purple for second, amber for third
- Active project row: light gray background, medium-weight text
- Last item: faint "+ New project" in tertiary gray

---

## Top Bar

Height: 52px. White background. Bottom border: 0.5px faint.

Left to right:

- **Project name** — 14px, medium weight ("Website Redesign")
- **Status badge** — small pill, teal background (`#E1F5EE`), teal text ("Active"), 11px, 4px border radius
- **Live indicator** — small pill with a pulsing green dot (CSS keyframe animation,
  opacity 1→0.3→1, 1.8s infinite) and "Live" label in 11px teal text
- **Flex spacer**
- **Search bar** — 160px wide, light gray background, 0.5px border, rounded,
  12px placeholder "Search tasks..." with a small search icon
- **"Add task" button** — teal background (`#1D9E75`), white text, 12px, medium weight,
  small "+" icon on the left, rounded corners
- **User avatar** — 28px circle, light purple background (`#EEEDFE`), purple initials ("AK"), 11px

---

## Kanban Board (Center Content)

Padding: 16px. Horizontal flex layout. Columns are 220px wide, fixed, with 12px gap.
Overflow-x scroll if needed.

### Three columns: To do / In progress / Completed

Each column has:
- A **column header** with a 3×14px colored left stripe, column title in 12px medium gray,
  and a count badge (rounded pill, light gray background, 11px)
  - To do stripe: gray (`#B4B2A9`)
  - In progress stripe: amber (`#EF9F27`)
  - Completed stripe: teal (`#1D9E75`)

### Task Cards

White background, 0.5px border, 12px border radius, 12px padding.

Each task card contains:

**Top row**
- Task title: 12px, medium weight, left-aligned
- Priority badge: right-aligned, 10px, colored pill
  - High: red background `#FCEBEB`, red text `#A32D2D`
  - Medium: amber background `#FAEEDA`, amber text `#854F0B`
  - Low: green background `#EAF3DE`, green text `#3B6D11`
  - Completed: teal background, teal text ("Done")

**Description** (optional)
- 11px, tertiary gray, 1.5 line height

**Progress bar** (in-progress tasks only)
- 3px tall, light gray track, amber fill, rounded, sits below the description

**Footer row**
- Due date: left side, 10px, small clock icon
  - Overdue: red text `#A32D2D`
  - Normal: tertiary gray
- Assignee avatars: right side, 22px circles stacked with -4px left margin,
  each with a 1.5px white border
  - AK: purple (`#EEEDFE` bg, `#534AB7` text)
  - SR: teal (`#E1F5EE` bg, `#0F6E56` text)
  - PM: amber (`#FAEEDA` bg, `#854F0B` text)

**States**
- Hover: border color darkens slightly (150ms ease transition)
- Completed: opacity 0.7, title has `text-decoration: line-through` in tertiary gray

**"Add task" ghost button** (bottom of each column)
- Dashed 0.5px border, "+" icon + "Add task" label, 12px tertiary gray, full-width, rounded

---

## Right Contextual Panel

Width: 220px. White background. Left border: 0.5px faint.

### Activity Feed (top section)

Header: "Activity" in 12px medium weight.

Timeline list — each item:
- Colored dot at the top + vertical connector line linking dots
  - Teal dot: task moved
  - Purple dot: member assigned
  - Amber dot: priority changed
- Actor name: 500 weight, 11px
- Action text: 11px secondary gray
- Timestamp: 10px tertiary gray
- Connector: 1px faint border color, vertical

### Team Members (bottom section)

Separated by a top border. Micro-label "Members" in 10px uppercase with 0.08em letter-spacing.

Each row:
- 22px avatar circle + 12px name + role tag
- Admin tag: `#EEEDFE` bg, `#534AB7` text, 10px
- Member tag: light gray bg, muted gray text, 10px

Members:
- AK — Admin (purple)
- SR — Member (teal)
- PM — Member (amber)

---

## Toast Notification

Position: absolute, top-right corner of the shell (top: 10px, right: 10px)

- White background
- 0.5px full border (secondary weight)
- 3px left border override in teal
- 12px border radius
- Width: 220px
- Padding: 10px 14px
- Box shadow: `0 2px 8px rgba(0,0,0,0.06)`
- Title: 12px, medium weight, primary text — "Task assigned to you"
- Body: 11px, secondary gray — "Sneha R. assigned 'Mobile responsive breakpoints' to you"

Optional: slide-in animation from the right on mount.

---

## Color Palette

| Purpose            | Value      |
|--------------------|------------|
| Primary accent     | `#1D9E75`  |
| Primary light      | `#E1F5EE`  |
| Primary dark       | `#0F6E56`  |
| Amber accent       | `#EF9F27`  |
| Amber light        | `#FAEEDA`  |
| Amber dark         | `#854F0B`  |
| Purple accent      | `#7F77DD`  |
| Purple light       | `#EEEDFE`  |
| Purple dark        | `#534AB7`  |
| Red accent         | `#A32D2D`  |
| Red light          | `#FCEBEB`  |
| Green light        | `#EAF3DE`  |
| Green dark         | `#3B6D11`  |
| Surface background | `#F5F5F3`  |
| Border faint       | 0.5px, ~15% opacity black |

---

## Typography

- Font: system sans-serif (or `Inter` if available)
- Base size: 13px
- Weights used: 400 (regular), 500 (medium) — **never 600 or 700**
- All labels in sentence case
- Exception: section micro-labels use 10px, uppercase, 0.08em letter-spacing

---

## Spacing & Sizing

| Element              | Value              |
|----------------------|--------------------|
| Sidebar width        | 200px              |
| Right panel width    | 220px              |
| Topbar height        | 52px               |
| Kanban column width  | 220px              |
| Column gap           | 12px               |
| Card border radius   | 12px               |
| Card padding         | 12px               |
| Avatar size (small)  | 22px               |
| Avatar size (topbar) | 28px               |
| Progress bar height  | 3px                |
| Column stripe width  | 3px                |

---

## Animations

```css
/* Pulsing live dot */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.3; }
}
.live-dot {
  animation: pulse 1.8s ease-in-out infinite;
}

/* Card hover */
.task-card {
  transition: border-color 150ms ease;
}

/* Toast slide-in (optional) */
@keyframes slideIn {
  from { transform: translateX(240px); opacity: 0; }
  to   { transform: translateX(0);     opacity: 1; }
}
```

---

## What NOT to Do

- No purple gradient backgrounds
- No drop shadows on cards (use border only)
- No bold font weights (600 or 700)
- No ALL CAPS headings (only micro-labels)
- No dark sidebars
- No emoji in the UI
- No rounded corners on single-sided borders (e.g. `border-left` only)
- No nested scroll containers

---
---
description: Audit the app for accessibility (a11y) best practices
argument-hint: "[optional: file or component to focus on]"
---

Review the current app for accessibility (a11y) best practices.

$ARGUMENTS

Focus areas:
- Color contrast (WCAG AA)
- Semantic HTML (landmarks, headings, lists, buttons vs. divs)
- ARIA labels and roles (only where semantics fall short)
- Visible focus states and logical focus order
- Full keyboard navigation (tab, enter/space, escape)

If an argument is provided above, scope the review to that file or component;
otherwise review the whole app.

For each issue found, report:
1. The file and line
2. Why it's a problem and which users it affects
3. A concrete code patch to fix it

End with a short prioritized summary (most impactful fixes first).

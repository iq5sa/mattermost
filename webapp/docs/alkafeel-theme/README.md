# Alkafeel-Whatsapp web theme

The palette lives in one file, [`alkafeel_colors.json`](../../channels/src/packages/mattermost-redux/src/constants/alkafeel_colors.json).
[`alkafeel_themes.ts`](../../channels/src/packages/mattermost-redux/src/constants/alkafeel_themes.ts) maps its tokens onto Mattermost's theme schema. To change a brand color, change the JSON file and rebuild.

Colors used before the app's JavaScript has loaded can't read that file. If you change the palette, also update
`sass/base/_css_variables.scss`, `initial_loading_screen.css`, and the manifest colors in `webpack.config.js`.

## Themes

| Key (`ThemeSettings.DefaultTheme`) | Name | Behavior |
|---|---|---|
| `system` | System Default | Follows the OS light or dark setting and updates live. |
| `alkafeel` | Al-Kafeel Emerald | Always light |
| `alkafeel-dark` | Dark Emerald | Always dark. Used by anyone who hasn't chosen a theme, unless `ThemeSettings.DefaultTheme` is set. That setting needs a license. |

Mattermost's own themes and custom themes are still available. To offer only the brand themes, set
`ThemeSettings.AllowedThemes` to `system,alkafeel,alkafeel-dark`. That setting needs a license.

[`alkafeel-light.json`](alkafeel-light.json) and [`alkafeel-dark.json`](alkafeel-dark.json) are the complete themes in Mattermost's format.

## Theme properties

| Theme property | Light token | Dark token | Used for |
|---|---|---|---|
| `sidebarBg`, `sidebarHeaderBg`, `sidebarTeamBarBg` | `sidebar` | `sidebar` | Channel sidebar, team selector, global header, mobile header, admin sidebar |
| `sidebarText` | `background` | `text` | Channel names and sidebar icons |
| `sidebarUnreadText`, `sidebarTextActiveColor` | `surface` | light `surface` | Unread and selected channels |
| `sidebarTextHoverBg` | `text` | `surfaceElevated` | Hovered channel |
| `sidebarTextActiveBorder` | `accent` (gold) | `accent` | Selected channel marker, selected team ring |
| `sidebarHeaderTextColor` | `surface` | `text` | Global header |
| `onlineIndicator` / `awayIndicator` / `dndIndicator` | `success` / `warning` / `danger` | same | Presence |
| `mentionBg` / `mentionColor` | `accent` / `secondary` | `accent` / brand `dark` | Mention badges |
| `centerChannelBg` | `background` | `background` | Messages, threads, page background |
| `centerChannelColor` | `text` | `text` | Text. Muted text and borders are this color at reduced opacity |
| `newMessageSeparator` | brand `accentTextLight` | `accent` | "New Messages" line, which contains text |
| `linkColor`, `buttonBg` | `primary` | `primary` | Links, primary buttons, focus, switches |
| `buttonColor` | `surface` | brand `dark` | Primary button text. White on `#10B981` is only 2.5:1 |
| `errorTextColor` | `danger` | `danger` | Errors and destructive actions |
| `mentionHighlightBg` / `mentionHighlightLink` | `primaryLight` / `primaryDark` | `primaryLight` / brand `light` | Highlighted mentions, search matches, pinned posts |
| `codeTheme` | `github` | `monokai` | Code blocks |

## CSS variables for tokens the schema doesn't support

`applyTheme` publishes these. They're never saved with the user's theme, and other themes get neutral fallbacks.

| CSS variable | Token | Used for |
|---|---|---|
| `--surface-bg` | `surface` | Modals, menus, popovers, composer, admin cards. `_surfaces.scss` assigns it |
| `--surface-elevated-bg` | `surfaceElevated` | Expanded settings sections |
| `--border-default` | `border` | Default borders |
| `--semantic-color-{success,warning,danger,info}` | `semantic.*` | Notices, tags, banners, attachments, priority labels |
| `--semantic-color-contrast` | `surface` / brand `dark` | Text on a solid semantic color |
| `--center-channel-accent` | `primary` | Focus rings, "Following", unread dots. Gold isn't readable here in light mode |
| `--color-scheme` | n/a | Native inputs and select menus |

The admin console's `--sys-*` variables are now aliases of the variables above.

## Limitations

- The schema has no fields for Muted, Border, Surface, or semantic colors. Muted text is therefore an opacity of the text color that closely matches `#64748B` and `#8696A0`, not those exact values.
- Some token pairs are slightly under the 4.5:1 WCAG AA ratio for small text:
  - gold text `#9A7415` on the light background: 4.1:1
  - emerald or semantic text on a tint of itself in light mode, such as "Following": about 4.3:1
  - danger text `#EF4444` on a tinted dark surface: 3.3 to 3.6:1
- Mobile and desktop apps don't know "System Default". They show the colors that were active when it was saved.
- The workspace layout is always left-to-right in this fork, including in Arabic. Only login, signup, and password reset pages are right-to-left. The theme has no direction-dependent colors.
- Plugins inherit the theme if they use Mattermost's CSS variables or the `theme` prop. Colors hardcoded in a plugin aren't changed.
- Email templates are rendered by the server and aren't affected by web themes.

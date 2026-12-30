# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [6.X.X] - Month, XX, 202X

### Workspace

#### Changed

- [Dependencies] Monorepo-level dependency or tooling changes (resolutions, security patches, CI, etc.).

### React

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Header] New theme variable `--nav-link-nested-dropdown-background-color` for the third level of the navigation menu. By default it follows the existing navigation colors.

#### Changed

Changes that are not related to specific components

- [Header] The third level of the navigation menu expands inside the dropdown instead of opening on its left or right side. It stays open until the user closes it, opens another third level menu or leaves the dropdown.
- [Header] When the current page is on the third level of the navigation menu, that level is already expanded when the dropdown is opened.
- [Header] The navigation menu dropdowns have dividers between the links.
- [Header] The navigation menu dropdown buttons are named after their link by default, instead of "Avaa alasvetovalikko." and "Sulje alasvetovalikko.". Tests that find the buttons by the old names need to be updated.

#### Fixed

- [Header] Links in an open navigation menu dropdown keep keyboard focus when the header is rendered again, for example when the current page changes.
- [Header] Navigation menu dropdowns remove their window resize listener when they are closed.

### Core

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Component] What is added?

#### Changed

Changes that are not related to specific components

- [Component] What has been changed

#### Fixed

- [Component] What bugs/typos are fixed?

### Documentation

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Component] What is added?

#### Changed

Changes that are not related to specific components

- [Header] The usage, accessibility and customisation pages describe how the third level of the navigation menu works and its theme variables.

#### Fixed

- [Component] What bugs/typos are fixed?

### Figma

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Component] What is added?

#### Changed

Changes that are not related to specific components

- [Component] What has been changed

#### Fixed

- [Component] What bugs/typos are fixed?

### Icon kit

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Component] What is added?

#### Changed

Changes that are not related to specific components

- [Component] What has been changed

#### Fixed

- [Component] What bugs/typos are fixed?

### Hds-js

#### Breaking

- [Component] What are the breaking changes?

#### Added

- [Component] What is added?

#### Changed

Changes that are not related to specific components

- [Component] What has been changed

#### Fixed

- [Component] What bugs/typos are fixed?

## [6.0.10] - December, 23, 2026

### Workspace

#### Changed

- [Dependencies] Updated pnpm from 11.28.7 to 12.29.0.
- [Dependencies] Patch security vulnerabilities in dependencies and Sonar cleanup

### React

#### Added

- [TextInput] `buttonAriaHasPopup` prop sets `aria-haspopup` on the button, so screen readers can tell what the button opens.
- [StepByStep] New `stepHeaderLevel` prop for the heading level of the step titles.

#### Changed

- [StepByStep] When any step has a description, buttons or links, the step titles are headings one level below `headerLevel` instead of paragraphs, so that screen readers present the step content under its title.

#### Fixed

- [Table] The sort buttons are named with the column title followed by the sorting state, instead of the sorting state only, and the sorted column header has `aria-sort`.
- [Fieldset, SelectionGroup] The assistive text, and the error text in SelectionGroup, are linked to the fieldset with `aria-describedby`, so screen readers read them when the user enters the group.
- [Pagination] When the previous or next button becomes disabled after it is clicked, focus moves to the current page instead of being lost.
- [Pagination] Selecting the same page again after the page was changed from outside the component moves focus to the current page instead of losing it.
- [RadioButton, DataProvider] The Storybook examples put the radio buttons in a SelectionGroup and give them the same `name`, so they have a group label and work as one radio group.
- [StepByStep] Screen readers read the step number of a numbered step by step at the start of the step instead of after its content.
- [LoadingSpinner] The spinner element has `aria-hidden="true"`, so screen readers do not announce it as an empty group. The loading status is still announced with `loadingText` and `loadingFinishedText`.
- [Accordion] After the close button closes the accordion, focus is no longer moved back to the header button a moment later.
- [Breadcrumb] Items that have the same title no longer cause duplicate React key warnings.
- [DateInput] Clearing the field removes the error of an invalid or out-of-range date.
- [DateInput] The date picker is a modal dialog (`aria-modal="true"`), and the button that opens it has `aria-haspopup="dialog"` instead of `aria-expanded` and `aria-controls`. The date picker no longer has the hard-coded id `hds-date-picker`, which was repeated when the page had several date inputs.
- [DateInput] Dates that cannot be chosen are disabled buttons, like the other dates, instead of `span` elements with `aria-pressed` and `aria-disabled`, which a `span` cannot have.
- [DateInput] Focus moves into the date picker when it opens, to the selected date, today or the first date that can be chosen, in that order. Before, the date picker was still hidden when focus was moved, so focus stayed on the button.
- [DateInput] Escape closes the date picker and returns focus to the button that opened it. The Escape key press does not close a dialog that contains the date input.
- [DateInput] When the input has a clear button, closing the date picker returns focus to the button that opened it instead of the clear button.
- [DateInput] The date picker's month change announcement puts the month and year inside the alert, so screen readers read it.
- [Link] Numbers in the link text are kept in the aria-label of an external link.
- [Notification] Toast and invisible notifications set `role="alert"` on the notification content instead of the whole notification, so screen readers no longer read the close button's name as part of the alert. An `aria-live` prop is set on that alert too.
- [Button] The icons are wrapped in `span` elements instead of `div` elements, because only phrasing content is allowed inside a `button`.
- [Tabs] The arrow keys move focus from the last tab to the first and from the first tab to the last, instead of stopping at the ends of the tab list.
- [Select] Moving between options with the keyboard no longer scrolls the page.
- [Tooltip] The tooltip closes only when focus moves to an element outside it. It no longer closes when a screen reader moves into its content, when the user clicks its text, or when the user tabs to a link inside it.
- [FileInput] A file whose type the browser cannot detect is accepted only when its extension is in `accept`.

### Core

#### Changed

- [StepByStep] The Storybook examples use `h3` headings for the step titles.

#### Fixed

- [NumberInput, PasswordInput, PhoneInput, SearchInput, TextArea, TextInput] The Storybook examples link the assistive, error, success and info texts to the input with `aria-describedby`, so screen readers read them when the input is focused.
- [PasswordInput] The Storybook examples close the reveal password button and name it "Show password" instead of "Search".
- [SearchInput] The Storybook example closes the search button.
- [NumberInput, PasswordInput, PhoneInput] The invalid and success Storybook examples have the `hds-text-input--invalid` and `hds-text-input--success` classes, so the input border shows the state.
- [Fieldset, SelectionGroup] The Storybook examples link the assistive and error texts to the fieldset with `aria-describedby`, and each story has its own input ids.
- [Fieldset] The Storybook example's first name input no longer has an empty `aria-labelledby` attribute.
- [RadioButton] The Storybook examples put the radio buttons in a selection group (a fieldset with a legend) and give them the same `name`, so they have a group label and work as one radio group.
- [Table] The scroll shadows follow the scroll position in the minified CSS too. The minifier moved the `animation` shorthand after `animation-timeline`, so the shadow animations ran once on page load and left the start shadow visible on tables that cannot be scrolled.
- [StepByStep] The step marker and number are drawn with `:before` and the connecting line with `:after`, so screen readers read the step number of a numbered step by step at the start of the step instead of after its content.
- [LoadingSpinner, Button] The loading spinner Storybook examples have `aria-hidden="true"`, so screen readers do not announce the spinner as an empty group.
- [Notification] The "With close button" Storybook example sets `role="alert"` on the notification content instead of the whole notification, so the close button is not read as part of the alert.

### Documentation

#### Changed

- [RadioButton] The usage and accessibility guidelines say that radio buttons are always used in a selection group with the same `name`, and why.
- [StepByStep] The accessibility guidelines say when the step titles should be headings, and the core HTML examples use `h3` headings for the step titles.

#### Fixed

- [RadioButton] All examples put the radio buttons in a selection group with the same `name`. Before, the radio buttons in the HTML code example each had a different `name`, so they did not work as one group.
- [Table] The accessibility guidelines and the properties table describe how the sort buttons are named and how the sorting state is conveyed.
- [DateInput] The code and customisation examples have an `id` and a label, so each label is linked to its input with the `for` attribute.
- [DateInput] The date range example shows the selected end date when only an end date is picked.
- [LoadingSpinner] The core code and customisation examples have `aria-hidden="true"` on the spinner.
- [Footer] Every link in the examples has an `href`, so screen readers announce them as links, and the icon-only social media links have an `aria-label`.
- [FileInput] The drag and drop example has the label "Choose files" instead of "Drag and drop files here", and the accessibility guidelines tell how to write the label.
- [NumberInput, PasswordInput, PhoneInput, SearchInput, TextArea, TextInput] The core HTML examples link the assistive and error texts to the input with `aria-describedby`, so screen readers read them when the input is focused.
- [Fieldset, SelectionGroup] The core HTML examples link the assistive text to the fieldset with `aria-describedby`.
- [PhoneInput] The usage example has an `id`, so its label is linked to the input with the `for` attribute.
- [Tabs] Selecting a page tab, such as Usage or Code, keeps the keyboard focus on the selected tab and keeps the scroll position after the new page has loaded, instead of moving them to the top of the page.
- [Front page] The structure graph is a plain image, not a link to the image file.
- [Notification] The accessibility guidelines say that the title must convey the type of the notification without the icon, and recommend describing the type in the name of the notification (`notificationAriaLabel` in React, `aria-label` in Core) in the language of the page.
- [Typography] The heading examples do not have an `aria-label`, which had no effect on an element without a role. The Heading XXS example text is spelled correctly.

## [6.0.9] - November, 26, 2026

### Workspace

#### Changed

- [E2E] The local Docker e2e scripts install corepack, which the Playwright image no longer includes.

### React

#### Fixed

- [Accordion] The toggle button has `aria-controls` that points to the accordion content.
- [Header] Navigation menu dropdowns close when keyboard focus moves out of them. Escape closes the innermost open dropdown and moves focus to its button.
- [Tabs] Selecting a tab with the space key no longer scrolls the page.
- [Checkbox] Leaving out `checked` makes the checkbox uncontrolled, so `defaultChecked` sets the initial state and the checkbox can be toggled without `checked`.
- [Breadcrumb] The current page item has `aria-current="page"` instead of `"true"`.
- [Checkbox, NumberInput, PasswordInput, RadioButton, TextArea, TextInput] A given `aria-describedby` is combined with the ids of the helper, error, success and info texts instead of replacing them.
- [Card] The padding properties of `theme` are optional, so a custom theme can be given without them.
- [Accordion] The close button color is based on `--content-color` instead of the undefined `--content-font-color`.
- [Accordion] The close button no longer uses the deprecated `onKeyPress`. It relies on `onClick`, which native buttons also fire for Enter and Space, so the behaviour is unchanged.
- [DateInput] Enter is handled in `onKeyDown` instead of the deprecated `onKeyPress`. A consumer `onKeyDown` is still called, and Enter that confirms an IME composition no longer commits the value.
- [Linkbox] Enter is handled in `onKeyDown` instead of the deprecated `onKeyPress`. It is skipped when a consumer handler has called `preventDefault()` or an IME composition is in progress.
- [HeaderActionBar] The title and logo use `onKeyDown` instead of the deprecated `onKeyPress` for Enter and Space.

### Core

#### Fixed

- [Notification] Notification styles are compiled into `components/all.css` and `components/all.min.css` again.
- [StatusLabel] Font weight set to 500 to match Tag.

### Documentation

#### Changed

- [Hero] Clarified in the principles and accessibility guidelines that the hero should be placed inside the `<main>` element.

#### Fixed

- Fixed blank pages in the archived documentation versions
- [Notification] Core HTML code examples on the documentation site show notification styles again.
- [Patterns] The "Do" and "Don't" labels in the pattern guidelines are headings, so screen reader users can navigate to them.

## [6.0.8] - November, 9, 2026

### Workspace

#### Changed

- [Dependencies] Moved Storybook-only and unused packages between dependencies and devDependencies. `hds-core` now depends on `hds-design-tokens`.
- [Dependencies] Upgraded Stylelint to 17.16.0, `stylelint-config-standard-scss` to 17, and `stylelint-order` to 8.1.2.
- [Dependencies] Allowed the React 19 and Parcel 2.8 peer ranges that Gatsby, React Spring, and react-popper do not declare yet.

### React

#### Changed

Changes that are not related to specific components

- [Dependencies] `react-hook-form`, `@hookform/resolvers`, `yup`, and `@types/cookie` are devDependencies. `hds-design-tokens` is no longer a direct dependency. The `postcss` peer dependency was removed; PostCSS remains a dependency for critical CSS extraction.
- The ESM build keeps PostCSS in the server-rendering chunk. Bundlers that tree-shake unused exports leave it out of browser bundles that do not call the SSR helpers. A direct Node import from the package root still loads that chunk.

#### Fixed

- [FileInput] Long file names use `overflow-wrap: anywhere` instead of the deprecated `word-break: break-word`.
- Visually hidden text no longer sets the deprecated `clip` property. `clip-path` already hides it.

### Core

#### Changed

- [Dependencies] `hds-design-tokens` is a runtime dependency, so SCSS that uses the tokens package gets it installed with `hds-core`.

#### Fixed

- [Notification] `.visually-hidden` uses `clip-path: inset(50%)`. The previous `clip` value was invalid, so one pixel of an invisible notification could show.

### Documentation

#### Added

- [Icons] Added missing common usage descriptions for `artificial-intelligence`, `family-numerous`, `speechless`, and `universal-access` on the site icons list.

### Figma

#### Added

- [Icons] New unordered-list, ordered-list and translate icons

## [6.0.7] - October, 23, 2026

### Workspace

#### Changed

- [Tooling] Node in `.nvmrc` tracks `lts/krypton` instead of a pinned 24.18.0.
- [Dependencies] Updated Playwright and its Docker image from 1.63.0 to 1.64.1. Refreshed visual regression snapshots for the updated browser version.

### Documentation

#### Fixed

- Fixed keyboard focus getting trapped in editable code examples.

## [6.0.6] - October, 12, 2026

### Workspace

#### Changed

- [Dependencies] Updated pnpm to 11.27.0, Playwright and its Docker image to 1.63.0, and Axe Playwright to 4.13.0. Refreshed visual regression snapshots for the updated browser version.

### React

#### Added

- [Table] Horizontal scroll shadows at the edges of the table container, shown while there is content to scroll to in that direction and hidden when that end is reached.
- [Table] `withoutOuterBorder` property for leaving out the outer border of the table. The lines inside the table are not affected.
- [Table] `--caption-background-color` custom property for the background of the caption.

#### Changed

- Clarified CookieConsentCore API property documentation.
- [Table] Every line of the table is now 1px `var(--color-black-50)`: the new outer border, the line under the header row, the row lines and the vertical lines. The zebra variant keeps the row lines and uses `var(--color-black-5)` for the alternating rows.
- [Table] The caption stays in place when the table is scrolled horizontally, and is rendered inside an element of its own for that. The caption also has a background, so that the scroll shadows are not shown through it, and the space between the caption and the table is padding instead of margin.

#### Fixed

- [Button] Prevented buttons from stretching to the height of sibling elements inside flex containers.
- [CookieConsentCore] Fixed test action buttons becoming too narrow instead of wrapping on small screens.
- [StepByStep] JSX description is no longer wrapped in a paragraph element, which caused invalid HTML nesting.

### Core

#### Added

- [Table] Horizontal scroll shadows at the edges of the table container, with CSS only and without any changes to the markup. The shadows need support for CSS scroll-driven animations, and are not shown in browsers without it.
- [Table] `hds-table--without-outer-border` modifier for leaving out the outer border of the table. The lines inside the table are not affected.
- [Table] `hds-table__caption-content` element class. Wrap the content of the caption in it to keep the caption in place when the table is scrolled horizontally.
- [Table] `--caption-background-color` custom property for the background of the caption.
- [Table] `scrollShadows`, `captionContent` and `withoutOuterBorder` mixins, and the matching parameters of the `table` mixin.

#### Changed

- [Table] Every line of the table is now 1px `var(--color-black-50)`: the new outer border, the line under the header row, the row lines and the vertical lines. The zebra variant keeps the row lines and uses `var(--color-black-5)` for the alternating rows. The header row has no vertical lines, and the vertical header column has no horizontal lines.
- [Table] `hds-table-container` is now a grid and uses its own `::before` and `::after` for the scroll shadows. Custom styles that use those pseudo elements or that rely on the container being a block element need to be checked.
- [Table] The space between the caption and the table is padding instead of margin, so that the background of the caption covers it and the scroll shadows are not shown in the gap.

#### Fixed

- [Button] Prevented buttons from stretching to the height of sibling elements inside flex containers.
- [Link] Fixed `.hds-link--disable-visited-styles` using a hardcoded color instead of the `--link-color` custom property, causing visited links to revert to the default color when a custom link color was set.

### Documentation

#### Changed

- [Table] Documented the horizontal scroll shadows, the caption wrapper element, the `withoutOuterBorder` property and the `--caption-background-color` custom property.

#### Fixed

- Fixed pages with broken code examples
- Fixed anchor links in documentation site
- Links to form validation pattern code examples
- Fixed links to form validation pattern Storybook examples

## [6.0.5] - July, 17, 2026

### Workspace

#### Changed

- [Dependencies] Updated pnpm to 11.13.1 and refreshed same-major dependencies across the monorepo (React 19.2.x, Storybook 8.6.x, PostCSS, Playwright, and related tooling).

### React

#### Fixed

- [ssr] Fixed `getCriticalHdsRules` and `hdsStyles` critical CSS extraction for components that use nested CSS. Nested selectors are now flattened during the build and when styles are parsed, so SSR can correctly match rules such as `.tag_hds-tag > span` and `.TextInput-module_root.TextInput-module_invalid label` instead of emitting broken fragments.

## [6.0.4] - July, 6, 2026

### Workspace

#### Changed

- [Dependencies] Monorepo-level dependency or tooling changes (resolutions, security patches, CI, etc.).

### React

#### Fixed

- [Package] Restored dual ESM and CommonJS package output. Added conditional `exports` for `import` and `require` resolution, and corrected Rollup Babel runtime configuration so CommonJS bundles no longer emit broken helper imports.

#### Added

- [Select] Export TypeScript types from `hds-react`: `SelectProps`, `SelectCustomTheme`, `FilterFunction`, `SelectTextKey`, `SelectTexts`, `SelectTextProvider`, and `OptionIterator`. `SearchFunction` and `SearchResult` (shared with Search) are used for the `onSearch` prop.
- [Search] Export TypeScript types from `hds-react`: `SearchCustomTheme`, `SearchResult`, `SearchTextKey`, `SearchTexts`, and `SearchTextProvider`. `SearchProps` is exported from the Search component. The existing `TextKey` export is unchanged.

### Core

#### Fixed

- [Build] CSS-to-JS build step now writes separate ESM (`.js`), CommonJS (`.cjs`), and TypeScript (`.ts`) modules with correct file paths, and exposes conditional `exports` so bundlers and Node resolve the right format.

### Hds-js

#### Fixed

- [Package] Added conditional `exports` mapping `import` and `require` to the ESM and CommonJS entry points, fixing broken module resolution in mixed ESM/CJS toolchains.

## [6.0.3] - June, 16, 2026

### Core

#### Fixed

- [Typography] Fixed italic rendering for Helsinki Grotesk Pro.

## [6.0.2] - May, 29th, 2026

### Workspace

#### Changed

- [Dependencies] Monorepo-level dependency or tooling changes (resolutions, security patches, CI, etc.).

### React

#### Breaking vs. 5.x (already in v6.0.0)

- [Package] `react` and `react-dom` peer dependencies updated to require `^19.0.0` (React 19 or later). Earlier React majors are no longer supported (since `v6.0.0` already).

### Documentation

#### Fixed

- [Multiple components] Removed already obsolete props from component props tables.

## [6.0.1] - May, 13th, 2026

### Core

#### Fixed

- Renamed a style file to process it properly in build-process (css -> scss).

### Documentation

#### Fixed

- Code area font was changed in version update -> changed to monospace to match previous styling and be more clear.

## [6.0.0] - May, 12, 2026

- Upgrade to React 19, Storybook 8 and Gatsby 5

#### Changed

- [Tooling] Raised the supported Node.js major for the monorepo and published packages: `package.json` `engines.node` is now `^24`, and `.nvmrc` pins the version used for local development and GitHub Actions (see the file in the repo root). Contributors and CI should use Node 24 accordingly.

### React

#### Breaking

- [ErrorSummary] Removed the ErrorSummary component. Use `<Notification type="error">` instead.

### Core

#### Breaking

- [ErrorSummary] Removed the ErrorSummary component. Use the Notification component with error type instead.

### Figma

#### Fixed

- Forced new font rendering in all components using the library typography styles

#### Unreleased

##### Added

- [Card] New breakpoint variants for card with Image
- [Card] New skeleton state (loading) variants
- [Patterns / Search Results] New pattern documentation for Search results page. Includes specifications, variations, accessibility notes and prototypes

##### Changed

- [Card] Title fontsizes changed to H4 size, and if link: underlined by default
- [Card] Text card category tag placement unified with image card
- [Footer] Updated footer documentation with new guide on usage of optional sections and theme support
- [Footer] Footer component properties support now hiding/showing optional sections
- [Footer] Introducing a new "Custom section" (hidden by default), with 4 groups combining linked headings, text layers and navigation links
- [Footer] Auto layout improvements for Navigation and Utility S/M sizes
- [Table] Introducing new table specification for use of lateral shadows in case of overflow scrolling.
- [Table] Table header, cell backgrounds and borders updated to improve consistency across services

##### Fixed

- [Card] Text card fixed to be more responsive

## [5.2.2] - July, 6, 2026

### React

#### Fixed

- [Package] Restored dual ESM and CommonJS package output. Added conditional `exports` for `import` and `require` resolution, and corrected Rollup Babel runtime configuration so CommonJS bundles no longer emit broken helper imports.

### Core

#### Fixed

- [Build] CSS-to-JS build step now writes separate ESM (`.js`), CommonJS (`.cjs`), and TypeScript (`.ts`) modules with correct file paths, and exposes conditional `exports` so bundlers and Node resolve the right format.

### Hds-js

#### Fixed

- [Package] Added conditional `exports` mapping `import` and `require` to the ESM and CommonJS entry points, fixing broken module resolution in mixed ESM/CJS toolchains.

## [5.2.1] - June, 16, 2026

### Core

#### Fixed

- [Typography] Fixed italic rendering for Helsinki Grotesk Pro.

## [5.2.0] - May, 7, 2026

### Workspace

#### Changed

- [Dependencies] Monorepo-level dependency or tooling changes (resolutions, security patches, CI, etc.).

### React

#### Added

- [Notification] Added `autofocus` prop that programmatically focuses the notification label after mount. Useful when using Notification as a form error summary — focus moves to the error list after a failed form submission.
- [Notification] Added `ul`, `li`, and `a` styles scoped to error-type notifications, so anchor-linked error lists are styled correctly out of the box when using Notification as an error summary.
- [Notification] Storybook stories for error summary examples.

#### Fixed

- [Select][Search] Restored public export of the `SupportedLanguage` type (`'fi' | 'sv' | 'en'`) from `hds-react`

### Core

#### Added

- [Notification] Storybook stories for error summary examples.

### Documentation

#### Added

- [Notification] Added "As error summary" variation to the usage page with an interactive playground preview demonstrating the form validation pattern.
- [Notification] Added editable "As error summary" code example to the code page, including the `autofocus` prop in the properties table.
- [Notification] Added accessibility guidance for the error summary pattern (autofocus, anchor links, re-submission focus handling).

#### Changed

- Removed outdated references to code examples from accessibility statement

## [5.1.0] - April, 27, 2026

### Testing

Replaced all still existant Loki tests with Playwright and removed Loki altogether.

### Workspace

#### Changed

- [Dependencies] Applied security-related updates at the monorepo level (Yarn resolutions and bumped packages such as axios, json5, form-data, lodash, cookie, and other transitive dependencies with known advisories). Downstream packages adjusted build tooling where newer PostCSS/cssnano stacks or stricter resolution rules required it.

### React

#### Breaking

- [Checkbox][Fieldset][FileInput][NumberInput][PasswordInput][PhoneInput][SelectionGroup][TextInput][TextArea][TimeInput][ToggleButton] Removed deprecated props `tooltipLabel`, `tooltipText` and `tooltopButtonLabel`

#### Changed

- [Build] CSS extracted by Rollup is minified with cssnano 5 and PostCSS 8–compatible options instead of the older cssnano path bundled with `rollup-plugin-postcss`, keeping minification working after the security-driven dependency upgrades.

#### Fixed

- [CookieConsent] Gracefully handle error when sessionStorage or localStorage is inaccessible
- [Header] Header Search margins in mobile screen sizes
- [Search] Removed accidentally added `multiSelect` -prop, which doesn't have any functionality

### Core

#### Changed

- [Build] Upgraded Core CSS build chain for compatibility with patched dependencies: PostCSS 8.4.x, postcss-preset-env 7, and cssnano 5, with minification options aligned to stable output (e.g. disabling SVGO in the cssnano preset where needed). Added a package-level `browserslist` and simplified `postcss-preset-env` usage accordingly.

#### Fixed

- [CookieConsent] Gracefully handle error when sessionStorage or localStorage is inaccessible

### Documentation

#### Added

- [Askem] Reaction buttons added below the content except for the documentation sit frontpage. Needs cookies to be accepted before appearing.

#### Changed

- [CookieConsent] Enabled removing unwanted cookies during site usage (concerns only hds documentation sites, no others).

#### Fixed

- [Foundation] Alert-dark color changed from #d18200->#c27900 
- Code example syntax highlighting colors to meet WCAG AA contrast requirements
- Code blocks are now scrollable using keyboard arrow keys
- Added aria-label for main navigation

### Hds-js

#### Changed

- [Dependencies] Bumped `cookie` and `lodash` to versions aligned with workspace security resolutions.

## [5.0.0] - March, 11, 2026

### React

#### Breaking

- [Hero] Responsive container and content max-widths have changed to match the design spec. Layout may differ from previous versions: the outer container is no longer constrained to `--container-width-xl` below the xl breakpoint (1248px); the heading and lead block use a content max-width (690px by default, overridable via `--hero-content-max-width`) with breakpoint-specific behavior per variant (single-column, image-bottom, image-left/right, background-image). Both React Hero and Core (HTML/CSS) Hero are affected.
- [SearchInput] Removed `SearchInput` component from React package. Use the new `Search` component instead. The Core (HTML/CSS) version of SearchInput remains available.
- [Select, Combobox] Removed deprecated `Select` and `Combobox` components from `components/dropdown/` directory. Use the new `Select` component from `components/dropdownComponents/select/` instead. The old components were deprecated in favor of the new modular dropdown components architecture.
- [Link] Link styling has changed.
  - **Spacing.** Icon spacing is applied on the anchor's direct children (first/last child). If you relied on specific wrapper or icon selectors for spacing, update them.
  - **Icons inherit size.** Inline link icons now follow the link's font size; previous size classes on the icon element may no longer apply as before.
- [Link] `openInNewTabAriaLabel` was renamed to `openInNewTabLabel`. The new prop controls the **visible** text appended when the link opens in a new tab (e.g. "(avautuu uudessa välilehdessä)"); that text is no longer added to the aria-label. The old prop was included in the composed aria-label for screen readers. Migrate by renaming the prop to `openInNewTabLabel`; use the same value if it was suitable as visible text (e.g. "opens in a new tab").

#### Added

- [Link] `iconEnd` prop to place an icon or element on the end side of the link text.
- [ModularOptionsList, Select] Single-select `Option` can now be given an `iconStart`-prop which renders preferably an icon to the start-side of the label. (type of `ReactNode`, designed to be used with 24px x 24px icons)

#### Changed

- Use Helsinki Grotesk Pro font instead of the old
- [Notification] body text size set to --fontsize-body-m all variations
- [Notification] Heading size and gaps in default/basic size inline updated
- [Notification] `link` prop added to enable native link in Notification.
- [Checkbox] Disabled state color changes due to accessibility (background and tick colours).
- [Hero] Layout implementation updated for improved responsiveness.

#### Fixed

### Core

- Use Helsinki Grotesk Pro font instead of the old

#### Breaking

- [Hero] Responsive container and content max-widths have changed to match the design spec. Container uses `--container-width-xl` only at xl/xxl (≥1248px); the heading and lead block use a content max-width (690px by default, overridable via `--hero-content-max-width`) from breakpoint-m up for single-column and image-bottom variants, and only at breakpoint-m for image-left/right and background-image variants. Layout may differ from previous versions.
- [Link] The **`.icon`** class was removed altogether from the link component; do not use it on link icons.
- [Link] The **`.vertical-...`** classes (e.g. `vertical-align-small-icon`, `vertical-align-medium-icon`) were also removed; icon alignment is now handled automatically not by using utility classes on the icon element.

#### Added

- [Link] Icons can be added with a **class on the anchor** in addition to the old way (an icon element inside the link). Use `hds-icon--<name>` with `hds-icon-start--<name>` or `hds-icon-end--<name>` on the `<a>` for pseudo-element icons (e.g. `hds-icon--link-external hds-icon-end--link-external` for the external link icon, or `hds-icon--document hds-icon-start--document` for a document icon). The previous pattern (e.g. `<span class="hds-icon ...">` or `<i class="hds-icon ...">` inside the link) still works.
- [Notification] New example on how to have a link inside notification.

#### Changed

- [Checkbox] Disabled state color changes due to accessibility (background and tick colours).
- [Hero] Layout implementation updated for improved responsiveness.

### Design Tokens

#### Breaking

- `alert-dark` UI helper colour changed from `#986700` to `#d18200` (affects Notification and any custom use of `--color-alert-dark`).

### Documentation

- Use Helsinki Grotesk Pro font instead of the old

#### Added

- [Select] Examples of `iconStart`-usage in Single select options.
- [Search] New Search component.
- [Header] New Header.Search subcomponent.

#### Changed

- [Breakpoints] Breakpoint tokens page updated: added `--breakpoint-xxl` (≥1440px) to the tokens table; container width tokens section simplified (deprecation notice and deprecated container-width-xs/s/m/l table removed).
- [Grid] Grid guidelines updated to six breakpoints (xxl added); breakpoint and container-width table now includes the xxl row.
- [SearchInput] Updated documentation to only cover Core (HTML/CSS) version. Examples now use vanilla JavaScript for interactivity.
- [Link] Code examples for Core use class-based external icon (`hds-icon--link-external hds-icon-end--link-external`) with no inner `<span>` or `<i>`. React props table updated with `iconEnd` and corrected `size` default.
- [Link] Accessibility and Code docs updated: `aria-label` behaviour is documented (internal links receive the prop as given; external links use the composed label), and the prop is listed in the React props table.
- [PhoneInput] Documentation updated: country code selection variant has been removed.

### Figma

#### Added

- [Placeholder] Added documentation to display how the placeholder can be themed to accommodate different needs
- [Colours] [Design-only] Token-based colour variables were added to the library.
- [Typography] [Design-only] Token-based font and font-size variables were added to the library.
- [Breakpoints] [Design-only] Token-based breakpoint variables were added to the library.
- [Spacing] [Design-only] Token-based spacing variables were added to the library.
- [Local styles] Added 4 styles for Link hover state, which were applied to Link component
- [Link] now has complete range of states inside the component
- [Grid and Breakpoints] Added note about Grid visualization in Figma
- [Grid and Breakpoints] Added a XXL breakpoint (≥ 1440px)
- [Grid and Breakpoints] Added min-/max-width to all Grid component instances (Figma)
- [Header] .HeaderSearch and .HeaderSearchModal subcomponents
- [Patterns/Search in Header] Added Header Search pattern and documentation, including:
    -Search History & Search Suggestion
    -Accessibility
    -Prototypes
- [Hero] Added a comparison table with details on where the max-width is applied within the different variants
- [SearchInput] The SearchInput offers now also a filter variant. The filter variant serves the filter functionality of select and multiselect components.
- [SearchInput] The input structure includes also an icon on the left side.
- [.ModularOptionList] New component dependency that provides building blocks for SearchInput and Select

#### Changed

- [Checkbox] Disabled state color has been modified to make it look disabled and contrasting with other checkboxes states while keeping it as much visible as possible. Changes were applied to border, background, label and required-indicator.
- [Colours] [Design-only] Token-based colour variables were applied to all colour-styles, meaning all components in this file are now connected to colour variables through the colour styles previously applied to them.
- [Colours] Changed Alert-dark HEX value from #D18200 to #C27900, so that the color will have minimum AA Non-text Contrast (3:1) when adjacent with Alert-light colour. This change automatically fixes reported Alert Notification contrast issue.
- [Typography] New font Helsinki Grotesk Pro VAR replaced in all styles through the default font-family variable
- [Typography] [Design-only] Token-based font and font-size variables were applied to all colour-styles, meaning all components in this file are now connected to font and font-size variables through the text styles previously applied to them.
- [Typography styles] Changed Link Regular, Bold and Medium styles text-decoration underline thickness from Auto to 1px
- [Typography styles] Changed Link Regular, Bold and Medium styles text-decoration underline offset from Auto to 10%
- [Link] Changed Link default state text-decoration underline thickness from 7% to 1px
- [Link] Changed Link hover state text-decoration underline thickness from 14% to 2px
- [Link] Changed Link default and hover state text-decoration underline offset from "Auto" to 10%
- [Link] Changed Link icon and text gap to be uniformly 2px in all link sizes in order to improve inline link distinction from other surrounding content. 
- [.NavigationLink] Changed Link icon and text gap to be uniformly 2px in all link sizes in order to align with link component
- [.NavigationLink] Changed the size of icons to match Link component sizing
- [.NavigationLink] Changed the style of the hover states from  Link Regular to Link Hover
- [.NavigationLink] Changed the style of the hover states that had styles applied 
- [.NavigationLink] Changed the text-decoration thickness and offset of the hover states that didn't have existing styles applied
- [Header] .Header.Navigationmenu L-breakpoint now uses the same subcomponent that all the other variants do
- [Header] Removed size variants and property from .Header.Navigationmenu.List, renamed the component
- [Header] New subcomponent .Header.Navigationmenu.ListItem divided from .Header.Navigationmenu.List now allows the changing of item states inside the navigation menu
- [Header] .Header.Navigationmenu L-breakpoint now uses the same subcomponent that all the other variants do
- [Header] Removed size variants and property from .Header.Navigationmenu.List, renamed the component
- [Header] New subcomponent .Header.Navigationmenu.ListItem divided from .Header.Navigationmenu.List now allows the  changing of item states inside the navigation menu
- [Select][Multiselect] Components now use ModularOptionList & SearchInput. Old subcomponents deleted
- [Grid and Breakpoints] Breakpoint XXL included a centered container with max-width of 1440px
- [Grid and Breakpoints] Spec table updated to better match development
- [Grid and Breakpoints] "Breakpoints in action" section removed
- [Header] Modified the .Header.ActionBar to include the .HeaderSearch
- [Header] Extended specification for Header functionalities (4/4)
- [Hero] Hero content has now a max-width of 690px aligning Hel.fi specifications. 
- [SearchInput] The structure has been updated to include the ModularOptionList for displaying history and suggestions. 
- [SearchInput] The target area of clear button and the internal search button has been increased. Also their focus area has been defined and documented. 
- [SearchInput] The internal search button features now also a border.
- [Notification] New body text size 16px all across the component
- [Notification] Inline/toast default size now has heading size XXS and tweaked gaps to optimize the variant for mobile sizes
- [Notification] Dismissable-prop ‘false’ by default

#### Fixed

- [Placeholder] Locked aspect-ratio in each variant. This affects all components in Figma using placeholder.
- [Hero] The Placeholder aspect-ratio fix implicated breaks in Hero design, thus auto-layout settings were added to make the breakpoint versions work better and avoid Koros breaking. These fixes could possibly bring changes to the layouts using the Hero in Figma. 
- [Design kit] Couple of fixes to Grid/breakpoint and Footer documentation
- [Link] Fixed incomplete state documentation
- [ModularOptionList] Text properties fixed
- [.Changelog instance] Markdown headings are now h4 for easier copying to Github changelogs 
- [SearchInput] Fixed broken structure between input and selection container when label is hidden.
- [.NavigationLink] fixed iconEnd to be a permanent property in all variants, removed bottom padding for icon.

#### Removed

- [PhoneInput, variant] Removed CountryCode variant from library after ending deprecation period
- [Dropdown] Removed from library after ending deprecation period

#### Unreleased

##### Added

- [Card] New breakpoint variants for card with Image
- [Card] New skeleton state (loading) variants
- [Patterns / Search Results] New pattern documentation for Search results page. Includes specifications, variations, accessibility notes and prototypes 

##### Changed

- [Card] Title fontsizes changed to H4 size, and if link: underlined by default
- [Card] Text card category tag placement unified with image card
- [Footer] Updated footer documentation with new guide on usage of optional sections and theme support
- [Footer] Footer component properties support now hiding/showing optional sections
- [Footer] Introducing a new "Custom section" (hidden by default), with 4 groups combining linked headings, text layers and navigation links
- [Footer] Auto layout improvements for Navigation and Utility S/M sizes
- [Table] Introducing new table specification for use of lateral shadows in case of overflow scrolling.
- [Table] Table header, cell backgrounds and borders updated to improve consistency across services

##### Fixed

- [Card] Text card fixed to be more responsive

## [4.10.0] - January, 29, 2026

Updated documentation build process for multi-version docs by replacing the `gatsby-source-git` setup with a local filesystem-based source and adding automatic version detection from the documentation directory structure.

- Security related updates and changes necessary due to them.

### React

#### Fixed

- [Login] Fixed missing export for `useTokenizedFetch` and related hooks (`useTokenizedFetchModule`, `useTokenizedFetchWithSignals`, `useTokenizedFetchTracking`, `useTokenizedFetchResponseTracking`) in the build output. These hooks are now properly exported and available when importing from `hds-react`.

#### Deprecated

- [SearchInput] Will be removed in the next major release.
- [Dropdown, Combobox] Will be removed in next major release.

### Documentation

- Remove obsolete Dropdown link from components listing

#### Fixed

- [Checkbox] Stories to include full interactivities.
- [Login] Fixed incorrect hook name in documentation: `useTokenizedFetchModuleTracking` should be `useTokenizedFetchTracking`.

## [4.9.0] - December, 18, 2025

- Security related updates and changes necessary due to them.

### React

#### Changed

Changes that are not related to specific components

- [Storybook] Loading HelsinkiGrotesk font from CDN
- Instead of using useLayoutEffect, use useIsomorphicLayoutEffect to handle SSR better.

#### Fixed

- [Select] Jumping to the end of Virtualized lists with END press.
- [Select] Select accepts options with an empty string value
- [Select] onClose was not triggered when navigating away with keyboard
- [Select] Keyboard navigation problems.
- [Login] TokenizedFetchModule exports were missing.
- [CookieConsent] Replaced inline event handlers with proper event listeners.

### Core

#### Changed

Changes that are not related to specific components

- [Storybook] Loading HelsinkiGrotesk font from CDN

### Documentation

#### Added

- [Cookie Consent] Example of adding `hds-*` namespace to personalised cookies group.

#### Changed

Changes that are not related to specific components

- Loading HelsinkiGrotesk font from CDN
- Updated the accessibility statement to remove the mention of a resolved table-related issue

## [4.8.1] - November, 10, 2025

Small fix to build process to output correct Typescript typings for some components which missed them.

### React

#### Fixed

- [CookieConsentContextProvider, useCookieConsent] Make `onChange`-prop optional (in `CookieConsentReactProps`)

### Documentation

#### Fixed

- [CookieConsent] Add `onChange` prop to Code-tab properties table.

## [4.8.0] - October, 30, 2025

- Security related updates and changes necessary due to them.

### React

#### Changed

- [Select] Removed aria-invalid property.

#### Fixed

- [Select] Select accepts options with an empty string value
- [Select] onClose was not triggered when navigating away with keyboard

### Documentation

#### Fixed

- [Footer] Code examples now consistently use English
- [Login] Tables now display correctly on small screens

## [4.7.1] - August, 27, 2025

### React

#### Fixed

- Bug in npm package path

## [4.7.0] - August, 27, 2025

### React

#### Added

- [DateInput] Aria-live, aria-controls and aria-expanded -attributes

#### Fixed

- [Login] Token renewal
- [Select] Mounting & unmounting sometimes prevented opening the dropdown
- [Select] Search cleared or messed up the previous selections made
- [Select] Select component didn't render last option on virtualize -mode
- [Select] Some aria-labels had no translations
- [Select] Add 'aria-live'-attribute to search/filter results on the Select component
- [Table] Aria-labels of sorting icons are now in sorting buttons
- [Tabs] Tabs has tabindex=0 to allow keyboard navigation
- [Header] Header logo had `role='link'` always, but now only when the logo is set as a link

### Figma

#### Changed

- [Koro] Added more instances of the wave to the component so it can be stretched into longer containers

#### Fixed

- [Accordion] Auto-layout fixes
- [Accordion] Changed vertical paddings to 24px in size S to support multi-row titles
- [Accordion] Adjusted padding for Close button chevron

## [4.6.0] - June, 5th, 2025

### React

#### Added

- [Multiple components] Add `tooltip`-component -prop to replace deprecated separate tooltip-props.

#### Changed

- [Multiple components] Use `InputWrapper` more extensively to harmonise `tooltip`, `infoText`, `helperText`, `successText` and `errorText` usages.

#### Fixed

- [FileInput] `defaultValue` was wrongly typed (TypeScript)

### Documentation

#### Changed

- [Multiple components] Examples of new `tooltip`-prop which replaces the deprecated separate props.

### Figma

- No changes from the previous version

## [4.5.0] - May, 14th, 2025

### React

#### Added

- [DateInput] Add possibility to give the wanted date format as `dateFormat` prop. Also adds `malformedDateErrorText` and `dateOutsideRangeErrorText` props to display more precise error messages. Now `minDate` and `maxDate` props also affect the written date too, not only the date picker with the picker.

### Documentation

#### Changed

- [DateInput] Document the new props added and changes to the old ones.

### Figma

#### Added

- [Tabs] Selected+focus state added

#### Changed

- [Tabs] Default state gray border removed and added to tab group container as in development and also to avoid issues with borders between tabs
- [Tabs] Tab group overflow made visible for tab focus to appear
- [Tabs] Breakpoint names clarified in specs

## [4.4.0] - April, 3rd, 2025

### React

#### Changed

- [Notification] `autoCloseDuration` is now calculated automatically if not provided (displayed a minimum of 4000ms)

#### Fixed

- [FileInput] `defaultValue` triggered the `onChange` prop function
- [FileInput] display the "No file selected" only when `required` prop is given and no file(s) selected
- [Footer] fix `Footer.Base` logo tabIndex issue, it was falsely given zero which prevented focus

### Documentation

#### Fixed

- Bug of anchor links on the documentation page
- Page footer Helsinki logo link
- Focus follows anchor links
- Permalinks of headings are fixed better for screen readers

### Figma

#### Fixed

- [Header] UniversalBar properties mix-up and responsiveness issues.

## [4.3.0] - March, 7, 2025

### React

#### Added

- [Select] Added `onClose`-property enabling better functionality for multiSelect (get the selected options when dropdown closes, not on every change).

#### Fixed

- [Login] Fix issue when cancelling logging in by browser back-button which caused the state to remain in "logging in", disabling the button.
- [SelectionGroup] Fix warnings about groups with no selections since the new guideline is not to have a preselected value.
- [Header] Keyboard navigation in mobile menu allows navigation to browser controls, but not to page contents under mobile menu

### Documentation

#### Added

- [Select] Add documentation and an example for added `onClose` property.
- [Getting started] Added links to Figma Community file

#### Fixed

- Site code-examples "Copy code" notifications now have progress bar to display that they close automatically without user interaction.
- [SelectionGroup] Do not recommend a preselected value anymore according to our new guideline.
- [Colours] Link to Figma colour examples

## [4.2.0] - February, 14, 2025

### React

#### Added

- [Select] Add ref prop to be able to for example focus the element programmatically
- [Select] Tooltip support

#### Fixed

- [Button] Fixed typing errors in conditionally changing variant to ButtonVariant.Supplementary
- [Select] Fixed keyboard navigation
- [Select] Fixed clearable property to be false as a default
- [Select] Fixed some issues with state out-of-sync with selections

### Documentation

#### Changed

- Old V1 documentation has been removed altogether

#### Fixed

- Accessibility statement has been updated
- Documentation site: improved accessibility with better aria-labels and landmarks

### Figma

#### Added

- [CookieConsent] New documentation for forbidden embeds. Dialog component used to design an overlay.
- [Patterns] New forms pattern page with examples/prototype frames

## [4.1.0] - January, 09, 2025

### React

#### Added

- [LoginProviderWithApolloContext] Login Provider with automatic ApolloClient context.
- [ApolloClientModule] New Login module for auto-appending api tokens to query headers.
- [ApiTokenClientTracker] Util to track api token changes and renewals.

#### Changed

Changes that are not related to specific components

- [GraphQLModule] Use the ApolloClient Module when available

#### Fixed

- [Login] External modules with Strict mode throwed an error
- [ssr] Login component works with SSR rendering
- [Login] Event listeners with Strict mode were lost in double render

### Documentation

#### Added

- Technology tags to all components
- Traficom contact information to accessibility statement

### Figma

#### Fixed

- [Header] Other actions menu item color fixed in header dark version.

#### Deprecated

- [PhoneInput] Country Code variant was deprecated.  Still available in the library but will be removed in the next major release.

### Hds-js

#### Added

- [ApolloClientModule] New Login module for auto-appending api tokens to query headers.
- [ApiTokenClientTracker] Util to track api token changes and renewals.

#### Changed

- [GraphQLModule] Use the ApolloClient Module when available

## [4.0.0] - November, 21, 2024

### React

#### Breaking

- [Tag] Rewritten Tag component
- [Button] Renewed Button component with theming support
- [Link] iconLeft prop is renamed to iconStart, size prop is now enum (LinkSize.Small, .Medium and .Large). Aria-label is now native so ariaLabel prop is now obsolete -> use aria-label.
- [Accordion] Changed size prop to use AccordionSize enum (AccordionSize.Small, AccordionSize.Medium and AccordionSize.Large) or without usin Typescript ("small", "medium" and "large"). Also theming has changed variables.
- [Notification] Changed size prop to enum (NotificationSize.Small, NotificationSize.Medium and NotificationSize.Large) or without using Typescript ("small", "medium" and "large"). The "default" size was removed and replaced with "medium".
- [ErrorSummary] Changed size prop to enum (ErrorSummarySize.Medium and ErrorSummarySize.Large) or without using Typescript ("medium" and "large"). The "default" size was removed and replaced with "medium".
- [Icon] Icon size changed to enum (IconSize.ExtraSmall, IconSize.Small, IconSize.Medium, IconSize.Large and IconSize.ExtraLarge) or without Typescript ("extraSmall", "small", "medium", "large" and "extraLarge").
- [Hero] The optional arrow icon takes vertical space and may require background color to be set.
- [SelectionGroup] Updated element spacings
- Typography changes to heading line-heights and letter-spacings
- [Hero] heading typography changes
- [Header] heading typography changes
- [Header.ActionBarSubItem] iconLeft and iconRight props renamed to iconStart and iconEnd
- [Dialog] heading typography changes
- [Dialog.Header] iconLeft prop renamed to iconStart
- [CookieConsent] heading typography changes
- [Accordion] heading typography changes
- [Pagination] Active element changed from "a" element to "span" element
- [Hero] content spacing changes
- [Icon] ariaLabel, ariaLabelledby and ariaHidden replaced by native aria-\* counterparts.
- [StatusLabel] iconLeft prop renamed to iconStart
- [Table] dataTestId prop changed to "data-testid"
- [Notification] dataTestId prop changed to "data-testid"
- [Logo] dataTestId prop changed to "data-testid"
- [Pagination] dataTestId prop changed to "data-testid"
- [StatusLabel] dataTestId prop changed to "data-testid"
- [Stepper] dataTestId prop changed to "data-testid"
- [Breadcrumb] ariaLabel prop changed to "aria-label"
- [Footer] ariaLabel prop changed to "aria-label"
- [Footer.Base] ariaLabel prop changed to "aria-label"
- [Footer.Custom] ariaLabel prop changed to "aria-label"
- [Footer.Utilities] ariaLabel prop changed to "aria-label"
- [Footer.Navigation] ariaLabel prop changed to "aria-label"
- [Footer.Link] ariaLabel prop changed to "aria-label"
- [Header] ariaLabel prop changed to "aria-label"
- [Header.ActionBar] ariaLabel prop changed to "aria-label"
- [Header.ActionBarItem] ariaLabel prop changed to "aria-label"
- [Header.LanguageSelector] ariaLabel prop changed to "aria-label"
- [Header.NavigationMenu] ariaLabel prop changed to "aria-label"
- [Header.Universalbar] ariaLabel prop changed to "aria-label"
- [SideNavigation] ariaLabel prop changed to "aria-label"
- [SkipLink] ariaLabel prop changed to "aria-label"
- [CookieConsent] Rewritten CookieConsent component
- [Dropdown/Combobox] replaced with Select
- [Dropdown/Select] replaced with Select

#### Added

- [Hero] New information element below the hero for photographer credits
- [StatusLabel] Added SCSS support and scss files are exported too. See documentation about usage.
- [Breadcrumbs] Added SCSS support and scss files are exported too. See documentation about usage.
- [Checkbox] Added SCSS support and scss files are exported too. See documentation about usage.
- [Button] Added SCSS support and scss files are exported too. See documentation about usage.
- [Table] Added SCSS support and scss files are exported too. See documentation about usage.
- [Notification] Added SCSS support and scss files are exported too. See documentation about usage.
- [Select] New Select component replaces the old one

#### Changed

Changes that are not related to specific components

- [Hero] The optional arrow element does not overlap with the element below
- [Notification] Change auto closing notification progressbar to decrease instead of increase.
- [LinkBox] Change size prop to an enum (LinkboxSize.Small, LinkboxSize.Medium, LinkboxSize.Large), not a breaking change though since the enum values are identical to the old ones.
- [Logo] Changed size prop to enum (LogoSize.Small, LogoSize.Medium, LogoSize.Large and LogoSize.Full) which correspond to previous values "small", "medium", "large" and "full".

#### Fixed

- [TextInput] Fixed issues with custom colors not applied to all elements.

### Core

#### Breaking

- [Hero] The optional arrow icon takes vertical space and may require background color to be set. Typography changes.
- [Tag] Rewritten Tag component
- [Button] Renewed Button component with theming support
- [Link] Renamed hds-icon-left class to hds-icon-start
- [Table] id and headingId props do not have default values anymore. Affects also the id of the CheckBox inside the Table. Also removed default dataTestId
- [Stepper] Removed default dataTestId.
- [Pagination] Removed default dataTestId.
- [SelectionGroup] Updated element spacings
- Typography changes to heading line-heights and letter-spacings
- [Table] heading typography changes
- [StepByStep] heading typography changes
- [Notification] heading typography changes
- [Highlight] heading typography changes
- [Pagination] Active element changed from "a" element to "span" element

#### Added

- [Hero] New information element below the hero for photographer credits

#### Fixed

- [TextInput] Fixed issues with custom colors not applied to all elements.

### Design tokens

#### Breaking

- Changed colour `black-60` from `#666666` to `#595959` due to contrast issues and the accessibility and readability improvement.

### Documentation

#### Breaking

- [CookieConsent] Updated cookie documentation to match new component

#### Added

- Documentation of older versions (3.11 & 2.17) of HDS is also available on the documentation site.
- [StatusLabel] Documentation about SCSS usage.
- [Breadcrumbs] Documentation about SCSS usage.
- [Checkbox] Documentation about SCSS usage.
- [Button] Documentation about SCSS usage.
- [Table] Documentation about SCSS usage.
- [Notification] Documentation about SCSS usage.
- [Shadow] Documentation about box-shadow usage.

#### Changed

Changes that are not related to specific components

- [Breadcrumbs] Changed Breadcrumbs status to stable
- [Dropdown] Changed Dropdown status to deprecated
- [Header] Changed Header status to beta
- [Hero] Added documentation and examples for new information element
- [Tag] Document the new Tag component and it's uses
- [Button] Renewed Button component with theming support
- [Notification] Changed according to new size enum.
- [ErrorSummary] Changed according to new size enum.
- [Icon] Document the size prop as enum usage.
- Changes to the line-heights in foundation/typography.

#### Fixed

- [Component] What bugs/typos are fixed?
- Links to old brand guide have been corrected with the new ones

### Figma

#### Added

- [Select, Multiselect] New components to replace Dropdown.
- [CookieConsent] New component replacing previous CookieConsent
- [Variables] The first variable named Deprecated is introduced.
- [Design kit] New page and documentation for Shadow styles. Shadow in the Overview. New Getting started-section.

#### Fixed

- [Checkbox, DateInput, FileInput, NumberInput, PasswordInput, PhoneInput, SelectionGroup, TextArea, TextInput, TimeInput] Refactored required indicator asterisk.
- [RadioButton, SearchInput, ToggleButton] Required indicator removed as unnecessary.
- [Dialog] Confirm variant has the correct question-mark icon now.

#### Changed

- [Checkbox] Removed paddings around checkbox and above label. Checkbox height changed from 28px to 24px.
- [Design kit] Components have a new configuration: Each component has its own page now. Moved documentation components to new page etc. Updated Colours-documentation page.
- [Local styles] Headings have new line-heights (check .txt. for details)
- [Local styles] Drop shadow-style removed, replaced by Shadow styles S-M matching HDS Shadow tokens
- [Dialog, Notification] Switched shadow effect to use Shadow L to match implementation
- [SelectionGroup] Removed 2px left and right padding and adjusted inner gaps.
- [Tag] Updated paddings for visually better icon alignments.
- [Tag] Changed icon property names to iconStart and iconEnd.
- [SearchInput] Replaced deprecated Dropdown.Option with new SearchInput.Option subcomponent.
- [PhoneInput] Replaced deprecated Dropdown component with Select in CountryCode variant

#### Deprecated

- [Dropdown] Component is now deprecated and will be removed in the future major version.

### Hds-js

#### Breaking

- [cookieConsentController] Removed
- [cookieController] Removed
- [getContent] Removed

#### Added

- [cookieConsentCore] New component for cookie consent handling
- [standalone/cookieConsentCore] Standalone version of the cookie consent component

## [3.11.0] - Oct, 31, 2024

### React

#### Changed

- [Header.LoginButton] Added onClick callback and props to append parameters to the login redirection url
- [Header.LogoutSubmenuButton] Added onClick callback and props to append parameters to the logout redirection url
- [LoginButton] Added onClick callback and props to append parameters to the login redirection url

## [3.10.1] - Oct, 09, 2024

### React

#### Fixed

- [Logo] Fixed data-testid attribute not being set with native props
- [Login] Fixed GraphQLModule exports

## [3.10.0] - Sep, 04, 2024

### React

#### Added

- [ssr] getCriticalHdsRulesSync, a syncronous version of the getCriticalHdsRules

#### Changed

- [Accordion] Component accepts all div element properties
- [Breadcrumb] Component accepts all nav element properties
- [Button] Component accepts all button element properties
- [Card] Component accepts all div element properties
- [Checkbox] Component accepts all input element properties
- [Columns] Component accepts all div element properties
- [DateInput] Component accepts all input element properties
- [Dialog] Component and its subcomponents accept all native elements properties
- [FileInput] Component accepts all div element properties
- [ErrorSummary] Component accepts all div element properties
- [Fieldset] Component accepts all fieldset element properties
- [Footer] Component and its subcomponents accept all native elements properties
- [Header] Component and its subcomponents accept all native elements properties
- [Hero] Component and its subcomponents accept all native elements properties
- [Highlight] Component accepts all figure element properties
- [ImageWithCard] Component accepts all div element properties
- [Koros] Component accepts all div element properties
- [Logo] Component accepts all img element properties
- [Notification] Component accepts all div element properties
- [SearchInput] Component and its subcomponents accept all native elements properties
- [Pagination] Component accepts all nav element properties
- [Section] Component accepts all div element properties
- [StatusLabel] Component accepts all span element properties
- [StepByStep] Component accepts all div element properties
- [Stepper] Component accepts all div element properties
- [Tabs] Component accepts all div element properties
- [Tags] Component accepts all div element properties
- [TextInput] Component accepts all input element properties
- [ToggleButton] Component accepts all button element properties
- [ToolTip] Component accepts all div element properties
- [BreadCrumb] ariaLabel is marked deprecated and aria-label should be used.
- [Footer.Base] ariaLabel is marked deprecated and aria-label should be used.
- [Footer.Custom] ariaLabel is marked deprecated and aria-label should be used.
- [Footer.Link] ariaLabel is marked deprecated and aria-label should be used.
- [Footer.Navigation] ariaLabel is marked deprecated and aria-label should be used.
- [Footer.Utilities] ariaLabel is marked deprecated and aria-label should be used.
- [Footer] ariaLabel is marked deprecated and aria-label should be used.
- [Header.ActionBar] ariaLabel is marked deprecated and aria-label should be used.
- [Header.ActionBarItem] ariaLabel is marked deprecated and aria-label should be used.
- [Header.LanguageSelector] ariaLabel is marked deprecated and aria-label should be used.
- [Header.NavigationMenu] ariaLabel is marked deprecated and aria-label should be used.
- [Header.HeaderUniversalBar] ariaLabel is marked deprecated and aria-label should be used.
- [Link] ariaLabel is marked deprecated and aria-label should be used.
- [Logo] dataTestId is marked deprecated and data-testid should be used.
- [Notification] dataTestId is marked deprecated and data-testid should be used.
- [Pagination] dataTestId is marked deprecated and data-testid should be used.
- [SideNavigation] ariaLabel is marked deprecated and aria-label should be used.
- [StatusLabel] dataTestId is marked deprecated and data-testid should be used.
- [Step] dataTestId is marked deprecated and data-testid should be used.
- [Stepper] dataTestId is marked deprecated and data-testid should be used.
- [Icon] ariaLabel, ariaLabelledby and ariaHidden are marked deprecated and aria-\* should be used.
- [Skiplink] ariaLabel is marked deprecated and aria-label should be used.
- [Table] dataTestId is marked deprecated and data-testid should be used.

#### Fixed

- [Header] Fixed an issue with ActionBarItem dropdowns not inside the menu in mobile
- [Header] Fix broken layout in mobile menu animations
- [Dialog] Fix broken scrolling and zooming in mobile devices

### Documentation

#### Added

- [ssr] Solution to use HDS styles with Next.js app router.

#### Changed

- [ssr] Improved documentation about using HDS styles with Next.js pages router.
- [Header] Added more detailed documentation.

#### Fixed

- [Grids] Fixed breakpoint-xs margin value from 12px to 16px to match implementation

## [3.9.0] - June, 2nd, 2024

### React

#### Added

- [Login] GraphQL module with api token integration
- [Header.LoginButton] Button to start the login process and handle errors.
- [Header.LogoutSubmenuButton] Button to start the logout process from the menu and handle errors.
- [Header.UserMenuButton] Button for a user menu that renders user's name and initials.
- [Header.ActionBarButton] A Button without dropdown items (as in Header.ActionBarItem)
- [Header.ActionBar] Add possibility to give the menu button a label with `menuButtonLabel` prop.
- [Header.ActionBarSubItem] Component for creating menus in Header
- [Header.ActionBarSubItemGroup] Container for creating grouped subitems with headings.

#### Changed

- [FileInput](packages/react/src/components/fileInput/FileInput.tsx) Added `minSize` property (default 0) for cases when the uploaded file must have non-zero length content

#### Fixed

- [TextInput, TextArea] Fix read-only input focus styles.

### Core

#### Fixed

- [TextInput, TextArea] Fix read-only input focus styles.

### Documentation

#### Added

- [Patterns] New page for Login pattern, instructions how HDS Login and Header.login should work together
- [Getting started] Added a link to HDS Figma tutorial
- [Header] Documented new features.
- [Login] GraphQL module documentation
- More detailed information on upcoming releases 4.0.0 and 5.0.0

#### Changed

- [Header] New documentation for ActionBarItems and Header.Login

#### Fixed

- [Getting started] Fixed old mentions of Abstract & Sketch

### Figma

#### Added

- [Header] New functionalities for Actionbar: Action items can have an option for dropdown menus. For now only Logged in user has custom user menu and button (Header.Login)
- [Header] In mobile breakpoints (XS-M) login button and logged-in user menu jump inside the Header.Mobilemenu that has a special accordion menu for dropdown.
- [Header] Added missing Breadcrumbs to dark theme.
- [Linkbox] Added four more tags into all variants. Reveal more tags from the layers. Nested instances also revealed. Example added to component frame.
- [Navigation pattern] Added header functionalities documentation for Header.Login (in the future these will be on Header component page)
- [TextInput, TextArea] Added missing read-only variants and redesigned focus ring.
- [PhoneInput, PasswordInput] Added missing read-only focus ring.

#### Fixed

- [Header] Mobilemenu link 2nd level names changed to Second level.
- [Header] Mobilemenu now aligned to right border. Menu button should always be the rightmost element in mobile breakpoints.
- [Hero] Flipped image 180 degrees in imageLeft, imageRight, imageBottom in XS size and diagonalKoros in all sizes.

#### Changed

- [Header] Login button now has sign-in icon instead of user - old Login actionitem is removed, please use Header.Login.
- [Header] Breakpoint width numbers added to property names to match Footer
- [Header] Nested instances revealed
- [Header] Actionitems have an updated focus styles
- [Header] Some header subcomponents have updated names. Header.Actionbar.Mobilemenu -> Header.Mobilemenu , to accommodate new features such as Header.Mobilemenu.Login
- [Header] Language select dropdown is now 320px wide like other Actionbar dropdowns.
- [Linkbox] Border-variants now have inside stroke, for better experience when building layouts
- [PhoneInput, PasswordInput] Read-only variants renamed to ReadOnly for consistency.

## [3.8.0] - May, 7, 2024

### React

#### Added

- [CookieConsent] Data stored by the HDS login component is now in the common cookies.
- [Login] Added a utility function to detect login callback error that could be ignored.
- [DateInput] Added example how to handle date ranges.

#### Changed

- [Login] API tokens are removed when user token renewal starts
- [Notification] Change auto closing notification progressbar to decrease instead of increase.
- [CookieConsent] Fixed SSR problem with "document not defined"

#### Fixed

- [Component] What bugs/typos are fixed?
- [Footer] Fix Koros height issue (Calm type was of wrong height)
- [Login] Fixed initialization failure in React strict mode when external modules are used.
- [ErrorSummary] Change wrong error icon to correct one

### Core

#### Changed

- [ErrorSummary] Change wrong error icon to correct one

### Documentation

#### Added

- [Login] Improved LoginProvider and api token client documentation.
- Added measure and outline addons to Storybook
- [DateInput] Added examples how to handle date ranges and validation.

#### Changed

- [Login] Login system is good enough to start using in production as well. We still welcome feedback and improve the component.
- [CookieConsent] Data stored by the HDS login component added to common cookie list.

#### Fixed

- [Component] What bugs/typos are fixed?
- [ErrorSummary] Change wrong error icon to correct one

### Figma

#### Added:

- [Hero] Added secondary buttons and a responsive wrapper to buttons.
- [Hero] Added buttons for the NoImage variant.
- [Hero] Introduced XXL variant sizes.

#### Fixed:

- [Hero] Adjusted arrow and photographer info for improved responsiveness and ensured all variants are built using the same component structure.

#### Removed:

- [Hero] Replaced preselected images with placeholders.
- [Hero] Replaced Diagonal variant's image with Placeholder image component (breaking change – resets used image).
- [Hero] Replaced ImageBottom variant's links with buttons (breaking change).

### Hds-js

#### Added

- [login] Added a utility function to detect login callback error that could be ignored.

### Hds-js

#### Changed

- [Login] API tokens are removed when user token renewal starts

## [3.7.0] - April, 11, 2024

### React

#### Added

- [CookieConsent] A new cookie is set containing version number of consents.

#### Changed

- [Link] Possibility to style a Link as button with `useButtonStyles` prop.
- [Header] Fixed an issue with inconsistent css-class order in SSR.
- [Select] Marked most props as deprecated. The redesigned next major version will have different props.
- [CookieConsent] Consent cookie's default domain was changed to window.location.hostname.
- [Combobox] Marked the component as deprecated
- [Footer.Base] Added `aria-hidden` to separators

#### Fixed

- [FileInput] FileInput accepts capitalized extensions (.png vs .PNG)
- [TextInput] Fix info, success and error icon shrinking when the description was long.

### Core

#### Changed

- [Link] Possibility to style a Link as button.

#### Fixed

- [TextInput] Fix info, success and error icon shrinking when the description was long.

### Documentation

#### Added

- [Hero] Added note that hero should not be used with side navigation.

#### Changed

- [CookieConsent] Cookie guidelines recommend using subdomains
- [Dropdown] Added notification about deprecated Combobox and deprecated Select props
- [Link] Added examples of styling Link as a button.
- [CookieConsent] Updated the list of cookies
- Updated Getting started-section for designers from Sketch/Abstract guidelines to Figma guidelines
  - This includes: Contributing guide, FAQ, Versioning, and a new Figma tutorial

#### Fixed

- [Typography] Fixed typo in Typography table, mobile heading title had extra x.

### Figma

### Changed

– [Design kit] The name on the project, file and cover is updated from HDS UI kit to HDS Design kit as per change of naming conventions to match the implementation more.
– [Footer] Copyright year updated from 2023 to 2024

### Fixed

– [Button] Focus ring stroke width fixed from 2px to 3px
– [Dialog] Fixed icon on Danger-dialog from info to alert to match implementation
– [NavigationPattern] Broken hero on NavigationPattern medium size example fixed.

### Changed

– [Design kit] The name on the project, file and cover is updated from HDS UI kit to HDS Design kit as per change of naming conventions to match the implementation more.
– [Footer] Copyright year updated from 2023 to 2024

### Fixed

– [Button] Focus ring stroke width fixed from 2px to 3px
– [Dialog] Fixed icon on Danger-dialog from info to alert to match implementation
– [NavigationPattern] Broken hero on NavigationPattern medium size example fixed.

## [3.6.0] - March, 6, 2024

### React

#### Changed

- [Tag] Marked changed and removed properties in the next major release

#### Fixed

- Warnings about "unmet peer dependency".
- Removed old & deprecated individual `lodash` dependencies and replaced with the full package and importing the needed functions only.
- [HeaderActionBarItemWithDropdown] Removed useless `@layer` css style which caused Jest/jsdom tests output errors.
- [Checkbox] Layout issue when using external label with htmlLabelFor-attribute
- [Table] Append className prop instead of overriding the existing classes

### Core

#### Fixed

- [Icons] Document-group icon wrong colors
- [Button] Some iOS-versions rendering rounded link buttons wrongly

### Documentation

#### Added

- [Icons] Added missing icons to site icons list
- Added links to React and Core Storybooks to Resources and Components pages

#### Fixed

- [Button] Fix wrong label on secondary Button variant example.
- [Notification] Fix Core showing and hiding Toast Notification example

### Figma

#### Fixed

- [Icons] Fixed document-group icon, removed stroke from the vector. Removed few export settings and fixed box’s black color to use HDS-token.

### Icon kit

#### Fixed:

- [Forms and information] Fixed document-group icon svg, removed stroke from the vector.

## [3.5.0] - February, 6, 2024

### React

#### Changed

- [Hero] Add support for showing an arrow-icon in the bottom left corner with theming support
- Normalize is now removed from the `hds-core` package which React-package relies on. If it causes trouble, it can be included in projects separately.

#### Fixed

- [TextInput] Hide native password reveal icon (Edge browser)
- The way styles were imported was broken and could result in faulty styles

### Core

#### Changed

- [Hero] Add support for showing an arrow-icon in the bottom left corner with theming support
- Normalize is now removed from the package, if it causes trouble, it can be included in projects separately.

#### Fixed

- [Text input] Hide native password reveal icon (Edge browser)

### Documentation

#### Added

- [Hero] Added examples and code of the arrow-icon

### Figma

#### Added

- [Hero] Added a visual arrow
- [Hero] Added a photographer information
- [Tag] Two new variants: Link (underlined) and Action (bordered) with interaction states
- [Icons] New icons in the Forms category: document-group, document-blank, document-blank-group, folder, folder-group & box

#### Changed

- [Hero] Variants named according to code implementation
- [Tag] Adjusted focus state offset to 2px

#### Fixed

- [Hero] Fixes for multiple variants e.g fonts, colours, paddings and improved Koro element usage and layout structure.

#### Removed

- [Tag] Removed state variants for informative tags
- [Hero] Removed the "new value" variant as it was unnecessary.

### Icon kit

#### Added:

- [Icons] New icons in the Forms category: document-group, document-blank, document-blank-group, folder, folder-group & box

## [3.4.0] - January, 16, 2024

### React

#### Changed

- [Header] Theme supports max-width and logo-height variables
- [TextInput] Support using TextInput component as a simple search field

#### Fixed

- [Dropdown] Clearing values from disabled Dropdowns is prohibited
- [Header.ActionBarItem] Fix click event handling issue in icons

#### Added

- [IconX] New icon for X service

### Core

#### Added

- [Icon] New icon for X service

#### Changed

- [Text input] Support using Text input component as a simple search field

### Documentation

#### Added

- [Hero] Note about scaling to diagonal koros examples
- [ErrorSummary] Add documentation for Error Summary component
- [Focus colour] Use of Focus style widths
- [Icons] New icon for X service added to assets list
- [Search input] Advice using a Text input as a simple search field if no suggestions and/or results are provided

#### Fixed

- Fixed Wave motifs links to Helsinki Brand pages
- [Header] Small fixes
- [Notification] Fix size texts

### Figma

#### Changed

- [Icons] Old Twitter icon renamed back to its original name so that Glyphfig script works correctly

### Hds-js

#### Added

- [cookieConsentController] The Cookie Consent controller for City of Helsinki cookies
- [cookieController] Controller for reading and writing City of Helsinki cookies
- [getContent] Common content for City of Helsinki cookies
- [login] Vanilla JS version of the login system

## [3.3.0] - December, 19, 2023

### React

#### Added

- [Header.ActionBarItem] New property "preventButtonResize" to prevent menu button shifting when clicked
- [Header.NavigationMenu] Mobile menu has open and close animation

#### Changed

- [Tag] Default value for `id` marked to be removed in the next major release.
- [Table] Default values for `headingId` and `id` marked marked to be removed in the next major release.
- [Select] Placeholder text inherits background color

#### Fixed

- [Header.LanguageSelector] Added `aria-current` to currently selected language button

### Documentation

#### Changed

- Updated grid documentation with information about the new Header

#### Fixed

- Add missing Next.js and Gatsby code snippets to foundations / server side rendering

### Figma

#### Changed

[UI Kit] Component frames now locked in the file to prevent accidental moving

## [3.2.0] - December, 5, 2023

### React

#### Added

- [DateInput] Support for customising date styles
- [Login] Support for getting api tokens from Keycloak
- [Accordion] Support for customising close button styles

#### Changed

- [Button] CSS supports reset and button types

#### Fixed

- [Header.NavigationMenu] Fixed navigation menu on mobile
- [Header.ActionBar] Added `aria-hidden` for separator
- [Checbox] Fixed Checkbox label taking space even if label not given (when using an external component as the label for it)

### Core

#### Changed

- [Button] CSS supports reset and button types

#### Fixed

- [Checkbox] Small changes to styles not to add padding when label not used (by using `hds-checkbox__label--hidden` class)

### Templates

#### Added

- Added new template for error page

### Documentation

#### Changed

- [Checkbox] Small addition to guide not to use the label-property at all when using an external label for the Checkbox
- [Accordion] Add close button theming properties

### Figma

#### Added

- [Icons] Added a new vector icon for X, replacing Twitter

#### Changed

- [Footer] Replaced old Twitter icon with X icon
- [SearchInput] Improved responsiveness with auto layout

#### Fixed

- [Tabs] Background colour removed to support different application background colours. Note! When using Tabs with a scroll-button in Figma, ensure to adjust the button's gradient fill to match the application's background for visual consistency

### Sketch & Abstract

#### Changed

- Updated HDS Sketch libraries to Sketch version 99.1. Please update your Sketch and files accordingly

### Icons

#### Added

- [Icons] Added a new vector icon for X

#### Changed

- [Icons] Renamed twitter to xx_twitter to indicate it's deprecated state

## [3.1.0] - October, 31, 2023

### React

#### Added

- [Footer] Added onLogoClick callback
- [Container] Added a new attribute to align it with Header
- [Login] New login components and utilities to provide OIDC authentication and api tokens

#### Changed

- [Checkbox, DateInput, Dropdowns, FileInput, NumberInput, PasswordInput, PhoneInput, SelectionGroup, NumberInput, TextInput, TextArea, TimeInput] Improved readability and accessibility of error, success and info states

#### Fixed

- [StepByStep] Fixed React warnings about missing keys.
- [Header] onDidChangeLanguage is now called only when language is changed.
- [Header] Fixed header dropdown overflow issues
- [DatePicker] Fixed selected date getting reseted in a controlled state
- [CookieConsent, Dropdown, FileInput, NumberInput, SearchInput, TextInput] Fixed button focus inside input components
- [Tag] Fixed margins with several lines long texts

### Core

#### Changed

- [Checkbox, NumberInput, PasswordInput, PhoneInput, SelectionGroup, NumberInput, TextInput, TextArea] Improved readability and accessibility of error, success and info states

#### Fixed

- [Tag] Border-radiuses and paddings to match designs
- [Link] Removed underline when using Button styles with Link

### Documentation

#### Added

- [Footer] Added onLogoClick callback
- [Form validation] Live examples for validation pattern
- [Form validation] Links to multi-page guidelines and components
- [Login] Documentation for the new Login system

#### Changed

- [FileInput] Changed from beta to stable
- [Pagination] Changed from beta to stable
- [SearchInput] Changed from beta to stable

### Fixed

Several new line issues breaking the documentation and examples
This is HDS -competition page was broken and not available
Unified error message implementation, examples and documentation

### Design kit

### Figma

We're excited to announce the availability of the HDS UI Kit in Figma (.fig) format! You can access it within the "hds-design-kit.zip" and import the file to use in your projects. Please be aware that this Figma file is independent and won't receive automatic updates from the original file.

If you're looking for an updatable Figma library, feel free to get in touch with the HDS team. An updatable version is accessible with Helsinki licenses, and we plan to make it available as a community file in the future. Stay tuned for updates!

#### Changed

- [Color styles] Quality of life improvement: added hex codes after color names for ease of access
- [Color styles] Changed greyscale color names to match token names, e.g. Grey-10 -> Black-10
- [Highlight] Changed the Quote to be a variant of Highlight component, not its own component, to match implementation

[HDS Form Components] Updated error, success and info text shared symbols in all input components

#### Removed

[Radio button] Removed error states for individual radio buttons, because individual radio buttons should not have an error state in any use cases.

#### Fixed

- [Highlight] Fixed paddings on all sizes and font, line-height to match implementation
- [Highlight] Linked text properties back to quote variants
- [Highlight] Correct color style attached to text color

### Sketch/Abstract

#### Changed

- [HDS Form Components] Updated error, success and info text shared symbols in all input symbols

#### Removed

- [Radio button] Removed error states for individual radio buttons, because individual radio buttons should not have an error state in any use cases.

#### Fixed

- [Dropdown] Border for dropdown menu fixed from 2px to 1px and example updated according to that

## [3.0.0] - October, 4, 2023

### React

#### Breaking

- [Navigation] Removed, use new Header instead
- [Footer] Redesigned and rebuilt
- [StatusLabel, Tag] Rectangular versions removed
- [LinkBox] Property name `withBorder` changed to `border`
- [Koros] Renamed variants Wave to Vibration and Storm to Wave

#### Added

- [Header] Added new Header-component
  - [Header.UniversalBar] Added new UniversalBar component
  - [Header.ActionBar] Added new ActionBar component
    - [Header.ActionBarItem] New component to display button icons
  - [Header.LanguageSelector] Added new language selector component
  - [Header.Link] Added new component to be used under Header components
  - [Header.NavigationMenu] Added new NavigationMenu component
- [Footer] (changed) is now redesigned with new components
  - [Footer.Custom] New component for custom content
  - [Footer.Link] New link component to be used under Footer components
  - [Footer.NavigationGroup] New component for displaying grouped navigation links
  - [Footer.UtilityGroup] New component for displaying grouped utility links
  - [Footer.GroupHeading] New component for group components headings
- [Header, Footer] Added navigation landmarks.

#### Changed

- Supported browserlist updated
- [RadioButton] Default value is not recommended anymore
- [Footer] Redesigned and rebuilt

#### Fixed

- [Breadcrumb] Theme variable typos
- [LoadingSpinner] Made more polite accessibility-wise, not interrupting screen readers anymore

#### Removed

- [StatusLabel, Tag] Removed rectangular versions
- [Navigation] New Header component is the replacement

### Core

#### Changed

- [Koros] Rename Koros variants according to brand
- [Koros] Renamed variants Wave to Vibration and Storm to Wave

#### Removed

- [StatusLabel, Tag] Rectangular version (default)

### Documentation

#### Added

- [Header] Added new Header and its sub-components' documentations
- [Footer] Added new Footer and its sub-components' documentations
- Added documention for focus colour tokens
- Added navigation pattern guidelines
- Added new releases page
- Added new guide how to migrate to 3.0.0

#### Changed

- [Koros] Rename Koros variants according to brand
- [Koros] Fix Storm and Wave Koros variant usage
- [Koros] Rename koros flipHorizontal to flipVertical
- Update contributing guide
- [Radiobutton, Checkbox, Toggle] Update guide for no default value
- [StatusLabel, Tag] Remove support for rectangular variants

#### Fixes

- [Breadcrumb, Hero] Added missing StatusLabelTooltips
- [Koros] Koros accessibility tab content copied from footer
- [Heros] Wrong css class in Hero component examples
- [LoadingSpinner] Change aria alert to polite
- [Breadcrumbs] Fixed typos in BreadCrumbCustomTheme variables

### Design kit

### Figma

There is a brand new Figma library available. The licenses are checked and provided separately, and currently available for a limited time. But if you're interested in switching to Figma, contact HDS team. It will be available with Helsinki licenses and in the future also as a community file.

### Sketch/Abstract

#### Added

- [Footer] New symbols following the hel.fi visual style. New symbols also include changes to all Footer sections. Service title is now mandatory. The Helsinki logo moved to the Base section. Separate symbols for Footers with custom content (e.g. partner information). New variant for the Utility section which allow more utility links and link groups
- [Header] New component replacing HDS Navigation

#### Changed

- Updated HDS Sketch libraries to Sketch version 98.3. Please update your Sketch and files accordingly.
- [Koros] Renamed Storm to Wave and Wave to Vibration according to brand
- [Page templates] Breakpoint-XS padding fix from 12px to 16px
- [Heros] Fixes for paddings and Lead Text width in sizes M and S

#### Deprecated

- [Footer] Old Footer symbols deprecated. These will be removed in a future major release. Switch to new Footer symbols as soon as possible
- [Navigation] Marked as deprecated, will be removed in the next major release. Replaced by HDS Header. Switch to new Header symbols as soon as possible

## [3.0.0-alpha.0] - July, 6, 2023

### React

#### Added

- [Header] New Header component to wrap all its child components
- [Header.UniversalBar] Optional component to display useful quick links
- [Header.ActionBar] Mandatory component to display service logo, language selection, search and user login
- [Header.NavigationMenu] Mandatory component to display navigation links

#### Changed

- [LinkBox] Property name `withBorder` changed to `border`
- [Koros] Renamed variants Wave to Vibration and Storm to Wave
- Supported browserlist updated

#### Deprecated

- [Navigation] New Header component will be the replacement
- [Tag] Rectangular version (default)
- [StatusLabel] Rectangular version (default)

### Core

#### Changed

- [Koros] Renamed variants Wave to Vibration and Storm to Wave

#### Deprecated

- [Tag] Rectangular version (default)
- [StatusLabel] Rectangular version (default)

### Documentation

#### Added

- [Header] Documentation - still a work in progress
- Helpful tooltip to explain statuses

#### Changed

- [Koros] Renamed variants Wave to Vibration and Storm to Wave

### Design kit

#### Added

- [Header] Add HDS Header.sketch file to shared libraries for HDS 3.0.0 Alpha release purposes. The shared library file includes new Header and Side navigation symbols.

## [2.17.1] - Feb, 7, 2024

### React

#### Fixed

- Removed old & deprecated individual `lodash` dependencies and replaced with the full package and importing the needed functions only.

## [2.17.0] - Aug, 18, 2023

### React

#### Added

- [Highlight] New component for quotes and text highlights

### Core

#### Added

- [Highlight] New component for quotes and text highlights

### Documentation

#### Added

- [Highlight] Documentation for new Highlight component
- Document tokens for focus colours

#### Changed

- Improved docs for creating new react components
- Updated contributing guide

#### Fixed

- Updated package dependencies

### Design kit

#### Added

- Figma API icon library export script

## [2.16.0] - June, 28, 2023

### React

#### Added

- [Select] New optional string property 'optionKeyField'
- [Combobox] New optional string property 'optionKeyField'

#### Fixed

- [FileInput] Max file size to accept sizes which equal the given limit
- [FileInput] Empty file.type prevented file uploads of unknown types

### Documentation

#### Changed

- Radio buttons should not have a default value

### Design kit

#### Changed

- [Accordion] Upgrade to Sketch version 97.1
- [Breadcrumbs] Upgrade to Sketch version 97.1
- [Buttons] Upgrade to Sketch version 97.1
- [Cards] Upgrade to Sketch version 97.1
- [Color] Upgrade to Sketch version 97.1
- [Cookies] Upgrade to Sketch version 97.1
- [Errors] Upgrade to Sketch version 97.1
- [Filters] Upgrade to Sketch version 97.1
- [Footer] Upgrade to Sketch version 97.1
- [Form Components] Upgrade to Sketch version 97.1
- [Grids and Breakpoints] Upgrade to Sketch version 97.1
- [Hero] Upgrade to Sketch version 97.1
- [Icons] Upgrade to Sketch version 97.1
- [Koros] Upgrade to Sketch version 97.1
- [Labels and Tags] Upgrade to Sketch version 97.1
- [Links] Upgrade to Sketch version 97.1 and update link-external icon
- [Loaders] Upgrade to Sketch version 97.1
- [Logo] Upgrade to Sketch version 97.1
- [Modals and Notifications] Upgrade to Sketch version 97.1
- [Navigation] Upgrade to Sketch version 97.1
- [Page templates] Upgrade to Sketch version 97.1
- [Pagination] Upgrade to Sketch version 97.1
- [Placeholders and templates] Upgrade to Sketch version 97.1
- [Shadow] Upgrade to Sketch version 97.1
- [Spacing] Upgrade to Sketch version 97.1
- [Step-by-step] Upgrade to Sketch version 97.1
- [Table] Upgrade to Sketch version 97.1
- [Tabs] Upgrade to Sketch version 97.1
- [Typography] Upgrade to Sketch version 97.1

## [2.15.0] - May, 25, 2023

### React

#### Added

- [Breadcrumb] New Breadcrumb component
- [Hero] New Hero component
- [StepByStep] New StepByStep component

- [Tooltip] Tooltips for status labels
- [Icon] 16 new UI icons

#### Fixed

- [Accordion] Fixed accordion with borders

#### Changed

- [StatusLabel] Marked default rectangular StatusLabel as deprecated. This will be removed in 3.0.0
- [Icon] New icon for link-external

### Core

#### Added

- [Breadcrumb] New Breadcrumb component
- [Hero] New Hero component
- [StepByStep] New StepByStep component

- [Tooltip] Tooltips for StatusLabels
- [Icon] 16 new UI icons

#### Changed

- [StatusLabel] Marked default rectangular StatusLabel as deprecated. This will be removed in 3.0.0
- [Icon] New icon for link-external

### Documentation

#### Added

- [Breadcrumbs] Documentation for new Breadcrumbs component
- [Hero] Documentation for new Hero component
- [StepByStep] Documentation for new StepByStep component

- [Tooltip] Tooltip documentation for all status labels
- [Button] Added example of button as a link

#### Fixed

- [Gatsby] Check and fix headers and their styles in Gatsby (H1-H6)
- [Accordion] Improve accordion examples and documentation

#### Changed

- Improved docs for creating new react components
- New and changed icons added to icon list

### Design kit

#### Added

- [Breadcrumbs] Breadcrumbs symbols for all HDS breakpoints
- [Hero] Eight Hero symbols for all HDS breakpoints
  – [Icons] Added 16 new UI icons (arrow-right-dashed, bag-cogwheel, binoculars, cogwheels, collapse, graph-columns, hammers, history, lightbulb, money-bag, money-bag-fill, scroll, scroll-cogwheel, scroll-content, scroll-group, shield)
- [Step-by-step] Step-by-step symbols for top, middle and bottom parts (two sizes: small & extra-large)

#### Changed

– [Accordion] Upgraded to Sketch version 96.3
– [Buttons] Upgraded to Sketch version 96.3
– [Cards] Upgraded to Sketch version 96.3
– [Color] Upgraded to Sketch version 96.3
– [Cookies] Upgraded to Sketch version 96.3
– [Footer] Upgraded to Sketch version 96.3
– [Form Components] Upgraded to Sketch version 96.3
– [Grids and Breakpoints] Upgraded to Sketch version 96.3
– [Icons] Upgraded to Sketch version 96.3
– [Icons] New icon for link-external
– [Koros] Upgraded to Sketch version 96.3
– [Labels and Tags] Upgraded to Sketch version 96.3
– [Links] Upgraded to Sketch version 96.3
– [Loaders] Upgraded to Sketch version 96.3
– [Logo] Upgraded to Sketch version 96.3
– [Modals and Notifications] Upgraded to Sketch version 96.3
– [Navigation] Upgraded to Sketch version 96.3
– [Pagination] Upgraded to Sketch version 96.3
– [Placeholders and templates] Upgraded to Sketch version 96.3
– [Shadow] Upgraded to Sketch version 96.3
– [Spacing] Upgraded to Sketch version 96.3
– [Table] Upgraded to Sketch version 96.3
– [Tabs] Upgraded to Sketch version 96.3
– [Typography] Upgraded to Sketch version 96.3

### Icon kit

#### Added

– [Icons] Added 16 new UI icons (arrow-right-dashed, bag-cogwheel, binoculars, cogwheels, collapse, graph-columns, hammers, history, lightbulb, money-bag, money-bag-fill, scroll, scroll-cogwheel, scroll-content, scroll-group, shield)

#### Changed

– [Icons] New icon for link-external

## [2.14.0] - May, 9, 2023

### React

#### Fixed

- [Accordion] Prevent page scroll when accordion is opened with the spacebar
- [SearchInput] SearchInput uses hds-core's SearchInput styles instead of TextInput's

#### Changed

- [SelectionGroup] Refactor code using deprecating React.Children API
- [SideNavigation] Refactor code using deprecating React.Children API
- [Tabs] Refactor code using deprecating React.Children API

### Core

#### Fixed

- [SearchInput] Unified CSS with TextInput

### Documentation

#### Fixed

- [FileInput] Added missing import
- Repository's README files updated to match current branch policy

#### Changed

- [StatusLabel] Rectangular variant marked as deprected
- Refactor code using deprecating React.Children API

### Design tokens

#### Added

- New token for focus color

### Design

#### Changed

- [Tag] Rectangular version marked as deprecated

## [2.13.0] - March, 27, 2023

### React

#### Added

- [FileInput] Supports defaultValue prop
- Styles are linted for better quality CSS

#### Changed

- [Tag] Deprecation warning for rectangular tag
- [Navigation] Deprecation warnings for Navigation components
- Storybook form validation library changed to a more stable one
- License updated

#### Fixed

- [Dialog] Fixed console error about useEffect returning null
- [NumberInput] Slow down number scrolling with mouse
- Normalized CSS doesnt' affect elements outside components anymore

### Core

#### Added

- License information added
- Styles are linted for better quality CSS

### Documentation

#### Added

- [Tag] Deprecation warning for rectangular tag
- [Navigation] Deprecation warning for Navigation

#### Changed

- Improve Stepper's accessibility documentation
- Improve repository's developer documentation on problem solving
- License updated

### Design tokens

#### Added

- License information added

### Design

- Sketch update 95.3

## [2.12.1] - February, 23, 2023

### React

#### Fixed

- Added missing helper texts and tooltips

### Documentation

- Added documentation for helper texts and tooltips
- Fixed version documentation

## [2.12.0] - February, 21, 2023

### React

#### Changed

- [Checkbox] Support for tooltips
- [Fieldset] Support for tooltips

#### Fixed

- [DateInput] Changed input type to textual so that even iOS users can write the date in addition of picking it from calendar
- [Navigation] Fixed sizing 320px screens where title overlapped menu button

### Documentation

#### Added

- Information about breaking changes and versioning in HDS

#### Fixed

- Date input default values for min and max
- Required field asterisk position to match the components

## [2.11.0] - February, 9, 2023

### React

#### Changed

- [CookieConsent] Updated missing Matomo cookies
- [CookieConsent] Improved translations

#### Fixed

- Updated dependencies
- [Dialog] Fixed background position jumping on some specific environments

### Design

#### Changed

- Update Design kit to Sketch 95.2

### Documentation

#### Added

- More component properties available in Storybook
- FAQ section about keyboard focus on Safari

#### Fixed

- Fix broken links in documentation

## [2.10.0] - January, 10, 2023

### Core

#### Changed

- [Button] Replace focus styles with focus-visible styles

### React Components

#### Added

- [CookieConsent] Add Tunnistamo signing cookies into default settings

#### Changed

- [CookieConsent] Change Matomo default domain to hel.fi

#### Fixed

- [Combobox] Keep available options visible after selecting
- [Combobox] Fix removing selected items when the options list is open
- [Tag] Remove false aria-hidden to improve accessibility in screen readers
- [SearchInput] Fix cursor jumping to the end when typing into the start or to the middle of the value
- [SearchInput] Trigger search on Enter keypress
- [SearchInput] Fix Home and End keypress functionality

### Documentation

#### Added

- [Noscript pattern] Add Finnish and Swedish translations to notification label and body texts
- [Tag] Mention the importance of the delete button aria-label in Tag accessibility documentation

#### Fixed

- [Tag] Fix Core and React accessibility examples

#### Removed

- Remove Git LFS instructions and guides since it is not used anymore in the repository
- Remove obsolete roadmap and what-is-new pages

## [2.9.0] - December, 21, 2022

### Design kit

#### Added

- [Tag] Possibility to override colours when using Tag symbols in Sketch

### React Components

#### Added

- [Accordion] Possibility to set notification heading level
- [Tag] Support for labelClass property

#### Fixed

- [DateInput] Datepicker performance improvements
- [DateInput] Unnecessary error logs removed from the tests
- [Dropdown] First dropdown tag is truncated if it's longer than the container

### Documentation

#### Changed

- Contributing guide on Github has been updated to serve a more streamlined process

#### Fixed

- Navigation component's language selector is now focusable

## [2.8.0] - November, 30, 2022

### Design kit

#### Added

- [Icons] New icon SwapUser

### React Components

#### Added

- [Icons] New icon SwapUser

#### Changed

- [CookieConsent] Text changes for the Finnish and Swedish language versions

#### Fixed

- [Dropdown] Menu scrollbar becomes visible when needed and the UI won't break
- [DateInput] No more errors when minDate is over ten years in the future
- [CookieConsent] No more errors from React. Portal if cookie consent modal is re-initialized or re-rendered after it has been closed.
- [TimeInput] No more console warning about time format

### Core

#### Added

- [Icons] New icon SwapUser

### Documentation

#### Added

- [Noscript pattern] Provides a consistent way of notifying the user to enable JavaScript to guarantee full functionality and coherent user experience

## [2.7.0] - November, 22, 2022

### Design kit

#### Added

- [Tags] New tag variants with rounded corners

### React Components

#### Added

- [Tags] New tag variants with rounded corners

#### Changed

- [DateInput, SearchInput, PasswordInput] Input fields' buttons have larger clickable area around them

#### Fixed

- [Theme] Fix useTheme hook
- [FileInput] Fix an issue with FileInput crashing

### Core

#### Added

- [Tags] New tag variants with rounded corners

### Documentation

#### Added

- [Theme] Mention CSS specificity in the SSR guidelines customization part

#### Changed

- Favicon documentation improvement

## [2.6.1] - November, 14, 2022

### Design kit

#### Fixed

- Compatibility issue with Abstract and Sketch by updating the linked library files to Sketch 94.1

## [2.6.0] - November, 9, 2022

### React Components

#### Added

- [SearchInput] Support for external value property
- [SearchInput] Search action label (or icon) on virtual keyboards

#### Changed

- Repository development guides content updated

#### Fixed

- [Combobox] Fix scrolling caused by moving the mouse
- [Select] Error icon is same as with other components

### Core

#### Changed

- Repository development guides content updated

### Design kit

#### Changed

- [Icons] Documentation examples updated – Work in progress
- [Logo] New favicons added
- Repository development guides content updated

## [2.5.0] - November, 1, 2022

### React Components

#### Added

- [Combobox, Select] Support for external label property

#### Changed

- [Icons] Childhood icon renamed to Children
- [Icons] Genderless renamed to Person-genderless
- React-scripts update to version 5

#### Fixed

- [Accordion] Fix heading accessibility
- [DateInput] Prevent Datepicker value from resetting on scroll
- [Navigation] Fix title accessibility
- [Notification] Fix toast accessibility
- [NumberInput] Fix stepper buttons accessibility

### Core

#### Changed

- [Icons] Childhood icon renamed to Children
- [Icons] Genderless renamed to Person-genderless
- [Link, Notification, Pagination, SearchInput, Tag] Simplify component style imports

### Design kit

#### Changed

- [Icons] Childhood icon renamed to Children
- [Icons] Genderless renamed to Person-genderless

### Documentation

#### Added

- Time format documentation

#### Changed

- [Icons] Childhood icon renamed to Children
- [Icons] Genderless renamed to Person-genderless

#### Fixed

- Accessibility issue i-tag was used in navigation link icons
- Accessibility issue Copy code - button did not show any feedback

## [2.4.0] - October, 10, 2022

### React Components

#### Added

- [SSR Support] for hds-react components
- [Icons] A total of 13 new UI icons added

#### Fixed

- [CookieConsent] Cookie consent title is now refocused on language change and the banner won't shrink unexpectedly
- [Link] Ability to pass an aria-label added to the Link component
- [TimeInput] Fixed an accessibility bug by grouping hours and minutes inputs under the same label. Added group="role" to the parent div of TimeInput component's hours and minutes inputs
- [TimeInput] Fixed an accessibility bug by using the correct id with the helper texts. This way the screen readers can connect the helper text to inputs
- Fixed the issue with useTheme hook throwing a warning in jest/testing-library tests when an HDS component is using a theme property
- Loki package updated. Now the Loki tests won't fail with Apple Silicon (M1)

### Core

#### Added

- [Icons] A total of 13 new UI icons added

### Design kit

#### Added

- [Icons] A total of 13 new UI icons added
  - Childhood
  - Company
  - Entrepreneur
  - Family
  - Genderless
  - Group
  - Key
  - Move
  - Occupation
  - Senior
  - Traveler
  - Vaccine
  - Virus

### Documentation

#### Added

- Documentation for the SSR support
- New UI icons

## [2.3.0] - September, 14, 2022

### React Components

#### Added

- [CookieModal] component for React
- [CookiePage] component for React

### Documentation

#### Added

- Documentation for the React CookieConsent components
- Cookie compliance Pattern documentation
- Common Helsinki cookies Pattern documentation
- Cookie consent Pattern documentation

## [2.2.0] - September, 8, 2022

### React Components

#### Added

- [Pagination] component for React
- [Table] Support for providing side effects before or after the Table component is done sorting
- [Notification] Accepts a custom aria-label for the notification section element

### Documentation

#### Added

- Documentation for the React Pagination component
- Documentation for Table component's onSort property
- Documentation for Notification component's notificationAriaLabel property

## [2.1.1] - July, 12, 2022

### React Components

#### Fixed

- [Navigation] Removed broken and unnecessary responsive CSS class causing problems with title font sizes

## [2.1.0] - June, 30, 2022

### React Components

#### Added

- [Navigation] DropdownLink component to support NavigationItem that can act as a link and as a menu toggle

#### Fixed

- [Dialog] Enable content scrolling only when the scrollable property is set to true

## [2.0.0] - June, 27, 2022

### Design Tokens

#### Breaking Changes

#### Added

- [Typography] New XXL heading size (64px)
- [Typography] New XL-Mobile heading size (40px)

#### Changed

- [Typography] Made changes to HDS heading font sizes to match Hel.fi styles
  - XL from 52 to 48px
  - L from 36 to 32px
- [Typography] Line-height tokens are no longer used for headings. All headings now have their own line-height value. Use helper CSS classes from Core to easily follow the new values.

#### Fixed

- [Colour] The grayscale tokens' hex values to match the percentage names

### Core

#### Breaking Changes

#### Added

- [Typography] Heading helper classes

#### Changed

- [Card, Notification, Table] Typography styles updated
- [Container] Only container-width-xl is restricting the container maximum width. Other maximum width restrictions for smaller screens have been removed.
- [Button] Update Supplementary button icon spacing

### React Components

#### Breaking Changes

#### Changed

- [Accordion, Card, Dialog, Footer, Linkbox, Navigation, Notification, Stepper, Table, Tooltip] Typography styles updated
- [Container] Only container-width-xl is restricting the container maximum width. Other maximum width restrictions for smaller screens have been removed.
- [Dialog] Updated Dialog header and content spacing to match the design
- [Link] The default size of the link to medium font size from small font size
- [Button] Update Supplementary button icon spacing

#### Removed

- [Accordion] Removed deprecated --button-border-color-hover theme variable
- [Table] Removed deprecated --background-color theme variable

### Design kit

#### Added

- [Typography] HDS heading styles have been synced with the new Hel.fi styles
- [Typography] New XXL heading size (64px)
  - This also means that the total amount of heading levels has been increased from 5 to 6
- [Typography] New XL-Mobile heading size (40px)
- [Accordion] Two additional Accordion sizes, L (Large) and S (Small)
- [Links] Two additional sizes for the Standalone link, S (Small) and M (Medium)

#### Changed

- [Typography] Made changes to HDS heading font sizes to match Hel.fi styles
  - XL from 52 to 48px
  - L from 36 to 32px
- [Typography] Made changes to HDS heading line-heights to match Hel.fi styles
  - XL from 62 to 48
  - L from 43 to 32
  - M from 29 to 32
  - S from 24 to 28
  - XS from 22 to 24
- [Typography] Made changes to HDS heading font weights to match Hel.fi styles
  - XL from Bold to Regular
  - L from Bold to Regular
  - M from Bold to Medium
  - S from Bold to Medium
- [Typography] Made changes to HDS body font sizes to match Hel.fi styles
  - Sizes available sizes are now 14, 16, 18 and 20px
  - The L size (18px) is now marked as the default size
- [Typography] Made changes to HDS body text line heights to match Hel.fi styles
  - S from 26 to 24
  - L from 27 to 28
  - XL from 30 to 32
- [Typography] Updated line-height token descriptions
- [Typography] Updated typography example artboards with new heading styles
- Updated all HDS example artboards with new heading styles
- [Accordion] Optional “Close” button at the bottom of Accordions
- [Accordion] Renamed and grouped the current set of Accordions under “M” size
- [Accordion] Increased the size of the collapse icon from 24x24 to 32x32 of M size symbols
- [Accordion] Small spacing changes to “Empty” accordion symbols
- [Grids and Breakpoints] Updated example artboards to reflect the new container width changes
- [Accordion] Updated symbols with new heading styles
- [Accordion] Small spacing changes to accommodate new heading styles
- [Accordion] The symbol now properly supports multi-line headers
- [Cards] Updated symbols with new heading styles
- [Cards] Small spacing changes to accommodate new heading styles
- [Footer] Updated symbols with new heading styles
- [Form Components] Updated date picker and error summary with new heading styles
- [Modals and Notifications] Updated symbols with new heading styles
- [Modals and Notifications] Small spacing changes to Notifications to accommodate slightly altered heading styles
- [Modals and Notifications] Small height changes to Dialogs to accommodate slightly altered body styles
- [Navigation] Updated symbols with new heading styles
- [Navigation] Updated the mobile symbol to use XSS heading token
- [Table] Small spacing changes to accommodate newly sized labels

#### Fixed

- [Cards] Fixed smart layout scaling of Text + heading Card with borders
- [Colour] Updated grayscale token hex values to match their exact percentage values
  - color-black-70 from #4c4c4c to #4d4d4d
  - color-black-40 from #999898 to #999999
  - color-black-30 from #b2b2b2 to #b3b3b3
  - color-black-10 from #e5e5e5 to #e6e6e6
  - color-black-5 from #f1f1f1 to #f2f2f2

#### Removed

- [Typography] Heading styles with Bussi colour (in the future, Black and White styled headings are recommended)

### Documentation

- The HDS 2.0 update features a rebuilt documentation site. The old version 1 documentation site can still be accessed at hds.hel.fi/v1. All changes included in this update are targeted at the new documentation site. The old documentation site will stay unchanged.

#### Added

- New documentation site
  - The new documentation site is entirely built with HDS components and is accessible. We hope that the new documentation site will act as an example both for using HDS components and building accessible websites with them.
  - New documentation site features include; a new page structure, redesigned component pages, live code editing for component examples, component customisation documentation, redesigned design token pages, redesigned getting started section
  - 2.0 guide pages (general explanation and migration guide)
  - FAQ page with answers to general, design, implementation, and accessibility questions
  - New HDS structure images to home and getting started pages
  - A notification to Navigation, Footer, and SideNavigation about the upcoming Hel.fi update

#### Changed

- Updated the Typography documentation
- Updated the Colour documentation to reflect new grayscale colour changes
- Updated the Breakpoint design token documentation to reflect new Container component changes
- Updated the Grid guidelines documentation to reflect new Container component changes
- Updated the What is new page
- Updated the Roadmap page
- Updated the accessibility statement
- Updated the following component statuses
- DateInput, Dialog, Link, and Table from “Draft” to “Stable”

#### Removed

- Migration guide to the 1.0 version (can be still found at the version 1 documentation site)

## [1.15.0] - May, 30, 2022

### React Components

#### Added

- [Navigation] add ariaLabel property
- [SideNavigation] add ariaLabel property

#### Fixed

- [Navigation] initializing of useMobile hook
- [SideNavigation] Keyboard navigation on small screens
- [Tabs] Tab OnClick callback is called also when a tab is selected with the keyboard

### Design kit

#### Changed

- Updated HDS Sketch libraries to Sketch 88.1

## [1.14.0] - May, 5, 2022

### React Components

#### Added

- [Dialog] className prop for dialog action button container to enable customisation
- [Link] ref prop to fix preloading content with Next.js framework
- Added support for React 17

#### Fixed

- [Dialog] Wrapping of dialog action buttons on desktop

### Design kit

#### Changed

- Updated HDS Sketch libraries to Sketch 86

## [1.13.0] - Apr, 21, 2022

### Core

#### Added

- Pagination

### React Components

#### Fixed

- [Dialog] Prevent unnecessary re-rendering when content state changes

### Design kit

#### Added

- New library: HDS Pagination
- Includes symbols for a Pagination component

#### Changed

- Updated HDS Sketch libraries to Sketch 85 (85.1)
- [Table] Removed smart layout from the Table Checkbox cell symbol (this allows hiding the Checkbox without changing the cell height)

### Documentation

#### Added

- Documentation for the Pagination component

## [1.12.0] - Mar, 22, 2022

### Core

#### Added

- [Checkbox] Indeterminate state

### React Components

#### Added

- [Checkbox] Indeterminate state
- [Tabs] initiallyActiveTab property for setting initially active tab (default is the first tab)
- [Tabs] Tab onClick property for adding callback for tab click

#### Removed

- Node engine restriction by replacing node-sass lib with sass

### Design kit

#### Added

- [Form Components] Indeterminate state for the Checkbox component

### Documentation

#### Added

- [Checkbox] Documentation for the indeterminate checkbox state

## [1.11.1] - Mar, 8, 2022

### Core

#### Fixed

- [Table] The header default background color

## [1.11.0] - Feb, 23, 2022

### Design Tokens

#### Added

- Box shadow design tokens

### Core

#### Added

- [Koros] Dense property for rendering denser patterns
- [Table] Add theme variable and a default value for table content cells' background-color
- [Card, Notification] Add possibility to add a box-shadow to elevate component

### React Components

#### Added

- Stepper
- [Koros] Dense property for rendering denser patterns
- [Table] ClassName property for table heading
- [Select, Combobox] Add clear button to Select and Combobox in single select mode
- [Card] Add possibility to customise heading aria-level
- [Table] Add theme variable and a default value for table content cells' background-color
- [Card, Dialog, Notification, Tooltip] Add possibility to add a box-shadow to elevate component

#### Changed

- [Select, Combobox] Set focus to input after the clear button is pressed

#### Fixed

- [ErrorSummary] Adds missing focus styles

### Design kit

#### Added

- [Form Components] Multi-page form Stepper component
- [Form Components] Multi-page form Stepper + heading templates
- New library: HDS Shadow
  - Includes three levels of shadow tokens; S, M and L
  - **Please refer to the HDS token documentation before using shadows!**
- [Koros] Dense koro variant
- [Koros] Angled koro variant

#### Changed

- Updated HDS Sketch libraries to Sketch version 83.2
- [Cards] An optional shadow to Card symbols
- [Footer] Added a possibility to use the new dense koro variant
- [Modals and Notifications] An optional shadow to Dialog symbols
- [Modals and Notifications] An optional shadow to Notification (Toast) symbols
- [Modals and Notifications] An optional shadow to Tooltip symbols
- [Modals & Notifications] Changed Small Tooltip symbol smart layout alignment from Left to Center. This change makes it easier to use inside other components when the tooltip text is edited.

#### Fixed

- [Typography] Incorrect link colour of the Medium Regular Centered body text

### Documentation

#### Added

- Multi-page form Stepper component documentation
- Multi-page forms Pattern documentation
- Box shadow token documentation
- [Koros] Code and usage examples for the new dense koro variant
- First draft of the inclusivity guidelines and best practices

#### Changed

- Set Fieldset, Number Input, Password Input, Phone Input, Time Input, and Toggle Button as stable components
- Replace Playground stories knobs tab with controls

#### Removed

- Removed deprecated Storybook addon/knobs library. Removes knobs-tab from stories.

## [1.10.0] - Jan, 31, 2022

### Core

#### Added

- [Icons] Thumb icons

#### Fixed

- [TextInput, TextArea] Prevent rounded corners in iOS browsers

### React

#### Added

- [Icons] Thumb icons

#### Changed

- [Tabs] Add support to use Tabs child components in Tabs namespace, for example, Tabs.TabList

#### Fixed

- [TextInput, TextArea] Prevent rounded corners in iOS browsers
- [Footer] Back-to-top will focus on the first focusable element

### Design kit

#### Added

- [Icons] Thumb icons
  - Thumbs up
  - Thumbs up filled
  - Thumbs down
  - Thumbs down filled

#### Changed

- Updated HDS Sketch libraries to Sketch 82 (82.1)

### Documentation

#### Added

- [Icons] Thumb icons to the Visual assets documentation
- [Koros] Guideline page on how to use Koro shapes

#### Changed

- [Tabs] Tabs child components use the Tabs namespace, for example, Tabs.TabList
- Updated Roadmap section

#### Fixed

- [Koros] Remove confusing inline style rotate from example

## [1.9.0] - Jan, 5, 2022

### Core

#### Added

- [Koros] Added possibility to rotate Koros
- [Search Input] Support for placeholder

### React

#### Added

- [Koros] Added possibility to rotate Koros
- [Search Input] Support for placeholder

#### Changed

- For local development of HDS React, restricted node version to supported versions 12-14

### Design kit

#### Changed

- Updated HDS Sketch libraries to Sketch 81 (81.1)

### Documentation

#### Added

- WP and Drupal notes to the developers’ Getting Started documentation
- An example of asking the user’s gender in a form in the Form pattern documentation

#### Changed

- [Koros] Added an example of a rotated wave motif shape
- [SearchInput] Added a placeholder text to all Playground and code examples

#### Fixed

- Resolved some critical dependency security threats for the new documentation site

## [1.8.0] - Dec, 9, 2021

### Core

#### Added

- [Icons] New icons
  - 4 45 deg angled arrows
  - Event
  - Coffee
  - Copy
  - Restaurant
  - Sitemap

#### Fixed

- [Buttons] Add active state to HDS buttons to add focus outline to Safari on click

### React Components

#### Added

- [Icons] New icons
  - 4 45 deg angled arrows
  - Event
  - Coffee
  - Copy
  - Restaurant
  - Sitemap
- [Search Input] Support for onChange property to listen to input value changes
- [Search Input] Support hiding search button
- [Tabs] Enable customisation through theme prop
- [Dropdown] Add icon support for multi-select variants of Select and Combobox components

#### Fixed

- [Buttons] Add active state to HDS buttons to add focus outline to Safari on click
- [Date Input] Fix previous and next month focus disappearing
- [Search Input] Clicking suggestion triggers onSubmit
- [Search Input] Removing selectedItem with an enter and a space keypress

### Design kit

**Added**

- [Form Components] Multiselect (Select and Combobox) with icon variants
- [Icons] New icons
  - 4 45 deg angled arrows
  - Event
  - Coffee
  - Copy
  - Restaurant
  - Sitemap
- [Modals and Notifications] Added new arrow positions for Tooltip to better match the implementation. New arrow symbols allow setting the arrow closer to the edge of the Tooltip.
- [Modals and Notifications] Examples of all possible arrow positions

**Changed**

- Updated HDS Sketch libraries to Sketch 80.1
- [Modals and Notifications] Slightly altered the symbol structure of the internal Tooltip symbols
- [Modals and Notifications] Renamed Above and Below Tooltips to Top and Bottom to better match terms used in the implementation
- [Modals and Notifications] Swapped names of Left and Right Tooltips to better match terms used in the implementation

### Documentation

#### Added

- New Icons: Icon set 12/2021
- Example of custom-themed Tabs
- Guidelines for using icons in Dropdown components

## [1.7.1] - Nov, 29, 2021

### React Components

#### Fixed

- [Table] Fixed duplicate id bug regarding table checkboxes

### Documentation

#### Fixed

- Typo fixes
- Fixed password input react storybook link

## [1.7.0] - Nov, 25, 2021

### React Components

#### Added

- Table
- [Date Input] Support disabling dates with custom logic
- [File Input] Support for tooltip

#### Fixed

- [Select] Accept null as component value
- [Date Input] Fix Datepicker dates keyboard navigation when min or max date is set
- [Linkbox] Pass custom className property to container element for easier styling

### Design kit

#### Added

- [Logo] Added logo language versions and size variants (40px and 60px) for Swedish and Russian
- [Tables] Symbols for table column sorting
- [Tables] Symbols for row selection (checkbox) cells
- [Tables] Symbols for empty header cells
- [Tables] Symbols for row selection column (default and zebra)
- [Tables] Detachable example tables for row selection

#### Changed

- Updated HDS Sketch libraries to Sketch version 80 (80.0)
- [Logo] Changed the component name to have a 2 letter prefix for all logo language variants. Simplified the symbol structure: logo symbols now have only three (3) colour variants; Black, White and Brand colour. The colour cannot be overridden for Black and White logos. If you need a brand colour Logo, use the “Logo/Brand colour” symbol and override with the desired brand colour.
- [Tables] Updated Table examples to show zebra colouring and selectable rows

#### Removed

- [Logo] Individual brand colour logo symbols. Use the new “Logo/Brand colour” symbol instead.

### Documentation

#### Added

- Favicon documentation to the Visual assets section
- [Tables] Documentation and examples of interactive (React) tables

#### Changed

- Updated Logo documentation to include the Russian language variant
- Updated Roadmap
- [Tables] Updated Table Playground examples to use React instead of HDS Core
- [DateInput] Added a small note to the documentation about disabling DateInput dates

## [1.6.0] - Oct, 28, 2021

### React Components

#### Fixed

- [Notification] Animations not firing with some build configurations, often in production builds

#### Added

- [Koros] Calm variant of Koros

### Core

#### Added

- [Table] Table component
- [Koros] Calm variant of Koros

### Design kit

#### Added

- [Tables] New Table symbols (new library file)
  - Column symbols
  - Cell symbols for custom tables
  - Example table symbols
- [Koros] M-sized Tyyni (Calm) variant
- [Typography] Text styles for right aligned body text

#### Changed

- Updated HDS Sketch libraries to the Sketch version 78 (78.1)
- [Koros] Clarified symbol layer naming in the override panel

#### Removed

- [Table] Marked old Table symbols as Deprecated. These will be removed in a future update

### Documentation

#### Added

- [Table] Documentation for the Table component

### Changed

- [Form pattern] Updated form examples to explain required fields better

## [1.5.1] - Oct, 11, 2021

### React Components

#### Fixed

- [Combobox] Prevented resetting selected values on tab keypress
- [Combobox] Fixed space keypress in the search, adds now a space into search term
- [Combobox] Added missing aria-expanded attribute for the dropdown button
- [File Input] Prevented unnecessary onChange calls on re-render
- [Number Input] Fixed resetting input value as an empty value
- [Time Input] Fixed value property

### Design kit

#### Changed

- Updated HDS Sketch libraries to Sketch 77 (77.1)
- [Form Components] Moved Date input symbols to the “Date & Time” category

#### Fixed

- [Form Components] Removed duplicate TextInput Active state symbols that were accidentally introduced last update
- [Icons] Removed duplicate example artboard entry for fast-forward icon

#### Removed

- [Form Components] “Date Input” category (symbols moved to “Date & Time”)

### Documentation

#### Added

- Link to the design kit to the designers’ Getting started page
- Link to the icon kit to the Icon documentation page
- Link to the favicon kit to the Logo documentation page
- Notes about Button role attribute usage when the Button is used as a link
- More Link component variation examples
  - Internal/external links, links that open in a new tab, links with icons

#### Changed

- Updated Card examples to use role="link" in their Buttons

## [1.5.0] - Sep, 22, 2021

### Core

- [Text Input] Added Info message to inform user of dynamic input value changes
- [Icons] New icons:
  - Shopping cart

### React Components

#### Added

- File Input
- [Text Input, TextArea, Password Input, Number Input, Time Input, Date Input, File Input] Added Info message to inform user of dynamic input value changes
- [Icons] New icons:
  - Shopping cart

#### Change

- [Accordion] Changed Accordion to open via header click
- [Accordion] Added support for accordion being open by default
- Use Date Input and Phone Input in the form examples
- Add Date Input and Phone Input validation in the form examples

### Design kit

#### Added

- [Form Components] File Input symbols
- [Form Components] New InfoMessage element that can be used with all form components
- Info message can be used to convey information to the user which otherwise could be left unnoticed. It is meant to inform the user if something has caused changes to the input.
- [Icons] Shopping cart icon

### Documentation

#### Added

- File Input documentation
- [Form validation pattern] Info message usage guidelines
- Missing components to form pattern documentation

#### Changed

- [Form pattern] Added missing form components to the form pattern documentation
- [Form pattern] Updated some of the images in the form pattern to use the current focus style
- Changed heading colour in all documentation site and Storybook examples from --color-bussi to --color-black-90

## [1.4.1] - Sep, 9, 2021

### React Components

#### Fixed

- [SideNavigation] Invalid CSS generating problems with testing libraries

## [1.4.0] - Sep, 7, 2021

### Core

#### Added

- [Icons] New icons:
  - Whatsapp

### React Components

#### Added

- Linkbox
- SideNavigation
- [Icons] New icons:
  - Whatsapp

#### Fixed

- [Number Input] Using stepper button will call onChange callback

### Design kit

#### Added

- [Cards] Linkbox symbols, including
  - Empty Linkboxes
  - Linkboxes with heading and text
  - Linkboxes with image, heading and text
- [Cards] Added custom Linkbox examples
- [Icons] WhatsApp icon
- [Navigation] Symbols for side navigation
  - Example navigation symbols both for Desktop and Mobile screen sizes
  - Side navigation item symbols for building custom content side navigations

#### Changed

- Updated all HDS libraries to the Sketch version 76 (76.1)
- [Cards] Updated symbol structure so it is easier to differentiate regular Card and Linkbox custom examples
- [Navigation] Renamed “Navigation” symbols to “Main navigation” to make them more easily distinguishable from the new side navigation symbols

#### Fixed

- [Cards] Text + heading with border symbol smart layout scaling

### Documentation

#### Added

- Side navigation documentation
- Linkbox documentation
- A guideline page about choosing between Checkbox, Radio button and Toggle button.

#### Changed

- Remove brand colors from form examples headings
- [Checkbox] Playground examples are now fully interactable
- [Radio button] Playground examples are now fully interactable
- Updated Roadmap

#### Fixed

- Fixed typo in the link to aremycolorsaccesible.com

## [1.3.1] - Aug, 11, 2021

### Design tokens

#### Changed

- Update color Spåra (color-tram) token value from `#009246` to `#008741`

### React Components

#### Changed

- [Navigation] Pass native event to onTitleClick
- [DateInput] Support clearing DateInput value programmatically

#### Fixed

- [Navigation] Remove border-radius from navigation focus style
- [Navigation] Add warning if lang-attribute is missing from Navigation.LanguageSelector option
- [Navigation] Fix Navigation component render when optional label property is missing
- [Footer] Fix footer icon a11y problems

### Design kit

#### Changed

- [Color] Spåra from `#009246` to `#008741` for better accessibility
  - This ensures that the Spåra is now easier to use both as a background color and as a text color
- [Form Components] Removed rounded corners from search input fields

### Documentation

#### Changed

- [Color] Updated documentation for the new Spåra (color-tram) color
- Add note about Navigation.LanguageSelector option's lang attribute

## [1.3.0] - Aug, 9, 2021

### Core

#### Added

- Link

### React Components

#### Added

- Link

#### Fixed

- [Form Components] Tooltip focus style
- [Form Components] Incorrect error icon
- [Notification] Inline notification z-index
- [TimeInput] Time input value on clear

### Design kit

#### Breaking

- Updated all HDS libraries to the Sketch version 74 (74.1)

#### Added

- [Links] New Link symbols
- Two main link variants
  - Inline links are positioned within a text element
  - Standalone links are used without an accompanying text element (similarly to buttons)
- Variants for different link types
  - Internal/External
  - File
  - Phone number
  - Email address
- [Color] Shared style for a visited link
- [Typography] Shared styles for a visited link

### Documentation

#### Added

- Link component documentation
- Upcoming breaking changes page which lists near future changes that may be considered breaking
- Guideline page for contributing for implementation
- Tutorial page for getting started with Abstract
- Links to Abstract collections to the Designers Getting started page

#### Changed

- Updated Roadmap
- Added a small note about Sketch Assistant link requiring Sketch to be installed
- Typo fixes
- Fixes to broken links

## [1.2.0] - June, 21, 2021

### Core

#### Added

- Fieldset

### React Components

#### Added

- Fieldset
- Toggle Button

#### Fixed

- [TextInput] Fixed error and success text alignments

### Design kit

#### Added

- [Buttons] Toggle button with two variants
  - Default toggle button
  - Toggle button with a horizontal label
- [Form Components] Fieldset with two variants
  - Default fieldset
  - Fieldset with borders

#### Changed

- [Form Components] Renamed all “Fixed” components to “Read-only” to match naming used in the implementation

#### Fixed

- [Color] Corrected a typo (Spåra → Metro) in the Colour Accessibility artboard
- [Grids & Breakpoints] Changed the XS template layout grid width from 296px to 288px (this now matches the HDS documentation)

### Documentation

#### Added

- Toggle button documentation and examples
- Fieldset documentation and examples
- Documentation and guidelines for creating new HDS icons
- Documentation for error messages related to multiple input fields to Form validation pattern

#### Changed

- Added a note to Checkbox documentation page about the choice between a Checkbox and a Toggle button

#### Fixed

- Corrected typos “from” to “form” in Storybook validation examples

## [1.1.0] - May, 25, 2021

### React Components

#### Added

- Password Input

#### Changed

- [Labels & Tags] Added icon support for StatusLabel
- [Labels & Tags] Increased the height of StatusLabel and Tag

#### Fixed

- [DateInput] Datepicker will use fallback positions if there is not enough space in the bottom and left.

### Design kit

#### Added

- [Color] Usage example images
- [Form Components] Password input symbols, including
- Input with a built-in visibility icon to display masked characters
- Input with external visibility icon buttons to reveal masked characters
- [Labels & Tags] StatusLabel with an icon variant

#### Changed

- [Color] Updated colour style example artboards to include some guidelines on how the colours can be used
- [Color] Separated fill colour example artboards into separate artboards Brand, Status and Grayscale
- [Form Components] Updated spacing and size of Select symbols to match newly sized Tag component
- [Form Components] Updated spacing and size of Combobox symbolss to match newly sized Tag component
- [Color] Renamed “Focus - light border” style to “Focus - slim border”
- [Labels & Tags] Slightly increased the size of the Default StatusLabel variant to match with the new icon variant
- [Labels & Tags] Slightly increased the size of the Tag to match with the new StatusLabel with icon variant

### Documentation

#### Added

- Documentation for the PasswordInput
- New examples of StatusLabel with icon to the StatusLabel documentation page
- Link to colour usage example images to the Colour documentation page

#### Changed

- Updated Storybook to version 6.2.9 to improve loading times

## [1.0.0] - May, 3, 2021

### React Components

#### Breaking Changes

#### Removed

- [Dropdowns] Removed deprecated Dropdown component

#### Changed

- Replaced alert and helper text icons with fill icons in form components
- Replaced notifications' icons with fill icons

#### Fixed

- [TextInput] Fixed text input height inside flexbox
- [DateInput] Fixed ref property
- [DateInput] Added datepicker min-width

### Design kit

#### Added

- [Logo] New favicon symbols with Light, Dark, Light transparent and Dark transparent variations
  - Favicon 16×16
  - Favicon 32×32
  - Favicon 48×48
  - MSTile 150×150
  - Apple touch icon 180×180
  - Android/Chrome favicon 192×192
  - Android/Chrome favicon 256×256
  - Safari pinned tab 260×260

#### Changed

- Updated all HDS libraries to Sketch version 71 (71.2)
- [Color] Cleaned up layer naming
- [Footer] Updated typography and icon library links
- [Form Components] Error text icon now uses a fill icon variant (alert-circle-fill)
- [Form Components] Success text icon now uses a fill icon variant (check-circle-fill)
- [Form Components] Updated Tag symbol library links
- [Form Components] Changed DateInput assistive text date format from DD.MM.YYYY to D.M.YYYY
- [Koros] Cleaned up layer naming and order
- [Labels and Tags] Updated typography and icon library links
- [Navigation] Mobile navigation symbols now use full-width button symbols. This fixes the issue where it was not possible to alter mobile navigation button labels without detaching the symbol.
- [Navigation] Updated icon library links
- [Modals and Notifications] Improved example artboard naming
- [Modals and Notifications] Notification title icon now uses fill icon variants
- [Modals and Notifications] Notification title icon now uses a corresponding status colour instead of black
- [Page templates] Updated mobile page template example with a correct content width
- [Page templates] Cleaned up artboard and layer naming
- [Placeholders and templates] Improved example artboard spacing
- [Placeholders and templates] Updated typography library links
- [Tabs] Renamed “HDS Tabs and Pages” to “HDS Tabs” to better match the library contents
- [Typography] Cleaned up layer naming and order

#### Fixed

- [Modals & Notifications] Clarified layer naming of Inline Notification variant symbols
- [Navigation] Incorrect icon library links
- [Navigation] Improved mobile navigation symbol scaling when instance size is increased horizontally

#### Removed

- [Accordion] Previously deprecated “List” symbols
- [Buttons] Previously deprecated Supplementary button symbols
- [Footer] Previously deprecated Footer symbols
- [Form Components] Previously deprecated multi-select dropdown symbols
- [Tabs] Paging symbols since they have not been implemented yet

### Documentation

#### Added

- Tutorial for transitioning to the HDS 1.0 version from older versions

#### Changed

- Component Pre-release status is now known as Draft
- Slightly updated the Draft status description on the Component overview page
- Updated multiple component statuses for the production release
- Loading spinner from Draft to Stable
- Tabs from Draft to Stable
- ImageWithCard from Draft to Stable
- Section from Draft to Stable
- Removed beta mentions from the website
- Updated Roadmap and What’s new section
- Updated Form pattern example images to use the fill icon style in error and success messages
- Updated Dialog code examples to follow better practices

#### Fixed

- Typos on most documentation pages

#### Removed

- Previously deprecated Dropdown component from the Component overview page table
- Redundant rows of LockOpen icon from the Icons page table

## [0.25.0] - April 15, 2021

### React Components

#### Breaking Changes

#### Removed

- [TextInput, TextArea, Number Input, Checkbox, RadioButton] Removed deprecated labelText property

#### Added

- Phone Input
- Dialog

#### Fixed

- [Select] Fixed content overlap with long labels

### Documentation

#### Added

- Dialog documentation
- Phone number input documentation
- Links to supportive resources

#### Changed

- Updated Roadmap
- Clarified definition of stable

### Design kit

#### Added

- [Buttons] Full-width button symbols. These are visually identical to default HDS Buttons but can be stretched in width (i.e. they use no smart layout which would resize the buttons).
- [Color] Added a shared fill style for a screen overlay
- [Form Components] Phone number input field symbols
- [Modals and Notifications] Dialog symbols with following variants: Confirm, Info, Danger and Scrollable

### Removed

- [Form Components] Removed deprecated phone number input from Text field > Input

## [0.24.0] - March 29, 2021

### Design kit

#### Added

- [Buttons] Loading button which can be shown during a loading action triggered by a button press
- [Form Components] Number input symbols
- [Icons] New set of icons, including customer-bot-negative, customer-bot-neutral, customer-bot-positive, document, headphones, save-diskette-fill, save-diskette, text-bold, text-italic and text-tool

#### Changed

- [Buttons] Changed the button state example artboard to use new Supplementary button symbols
- [Buttons] Increased Supplementary button inner spacing between icon and text label from 4px to 8px. Shorter spacing did not work well with icons with a large padding. This change is not fully implemented yet.
- [Form Components] Increased spacing between input field action buttons from 8px to 16px. This change was made to make it easier to tap actions on smaller screen sizes. This change is not fully implemented yet.
- [Icons] Divided icons into descriptive groups
- [Icons] Updated icon symbol export options

### React Components

#### Added

- Number Input
- [Buttons] Loading Button
- [Icons] New icons:
  - customer-bot-negative
  - customer-bot-neutral
  - customer-bot-positive
  - document
  - headphones
  - save-diskette-fill
  - save-diskette
  - text-bold
  - text-italic
  - text-tool

#### Fixed

- Navigation Component logout problem in SSR

### Core

#### Added

- Number Input
- [Buttons] Loading Button
- [Icons] New icons:
  - customer-bot-negative
  - customer-bot-neutral
  - customer-bot-positive
  - document
  - headphones
  - save-diskette-fill
  - save-diskette
  - text-bold
  - text-italic
  - text-tool

### Documentation

#### Added

- Number input documentation
- [Buttons] Loading button documentation
- [Icons] Documentation for new icons
- More detailed documentation about body text usage on mobile screens

#### Fixed

- Broken Storybook links for TextInput and TextArea
- Broken link in TimeInput documentation
- Incorrect text colour in TextInput error state examples

## [0.23.1] - March 15, 2021

### Design kit

#### Changed

- [Form Components] Combined Date and Time input under the same symbol group “Date and time”

#### Fixed

- [Form Components] Incorrect typography styles in the example artboards

#### Removed

- [Form Components] Time select symbols that were left out of the implementation. Use HDS Select instead.

### Documentation

#### Changed

- Updated Roadmap

## [0.23.0] - March 12, 2021

### Design kit

#### Added

- Time Input

### React Components

#### Added

- New Time Input component

#### Fixed

- Navigation component server side rendering issue

### Documentation

#### Added

- Time Input component documentation

#### Changed

- HDS roadmap updated

## [0.22.0] - March 3, 2021

### Design kit

#### Added

- Date field and date picker

#### Fixed

- Incorrect text color in TextInput Disabled state

### React Components

#### Added

- New date input with date picker

#### Fixed

- Remove unwanted footer border in Safari browser

#### Tooling

- Improve React component scaffolding script

### Documentation

#### Added

- Date input and date picker documentation

#### Changed

- HDS roadmap updated
- Add active link state to Navigation examples

#### Fixed

- Fix spelling in documentation
- Localisation page URL use British English
- Clarified data format guidelines for leading zeros for dates (leading zeros are not used for dates)

## [0.21.0] - January 19, 2021

### Core

#### Added

- New component: Search input (in [#345](https://github.com/City-of-Helsinki/helsinki-design-system/pull/345))

### React

#### Added

- Added `autocomplete` attribute for applicable fields in form validation examples (in [#359](https://github.com/City-of-Helsinki/helsinki-design-system/pull/359))

#### Fixed

- [LoadingSpinner] Fixed a bug related to cleaning of the notification area (in [#355](https://github.com/City-of-Helsinki/helsinki-design-system/pull/355))
- [TextInput, TextArea] Fixed focus outline animation glitch inside grid layout (in [#356](https://github.com/City-of-Helsinki/helsinki-design-system/pull/356))

### Documentation

#### Changed

- Updated status of multiple components to reflect their current completeness
  - Tooltip from `Pre-release` to `Stable`
  - Accordion from `Pre-release` to `Stable`
  - Card from `Pre-release` to `Stable`
  - Tag from `Pre-release` to `Stable`
  - SelectionGroup from `Pre-release` to `Stable`
- Removed `New` status from components that have been released more than 1 major release ago

## [0.20.0] - January 5, 2021

### Design kit

#### Changed

- Renamed “HDS Pagination” to “HDS Tabs and Pages”
- [Cards] Optimized images to reduce library file size
- [Cards] Updated links to shared typography styles

#### Added

- New library HDS Tabs and Pages
  - [Tabs and Pages] Tab list symbols of two sizes; Default and Small
  - [Tabs and Pages] Overflow tab list variant. This can be used in smaller screens and spaces where all tabs do not fit horizontally on the view.
  - [Tabs and Pages] Symbols for single tabs. These can be used to build tab lists with custom widths etc.
  - Library also includes old pagination symbols but they are not yet implemented into HDS and the design is subject to change
- [Color] Shared style for a lighter (2px) focus border. This style can be used in tight spaces or when the default 3px focus border is too visually distractive.

### Documentation

#### Added

- Documentation for Tabs component

#### Changed

- [TextField] Added a note about autocomplete WCAG requirement

### React

#### Added

- New component: Tabs (in [#343](https://github.com/City-of-Helsinki/helsinki-design-system/pull/343))

## [0.19.0] - December 22, 2020

### Design kit

#### Added

- HDS Accordion library, including
  - Two accordion symbols; Basic and With card variants
  - Empty accordion variant for building custom accordions
  - Tips how to build custom accordions using Buttons with icons

#### Changed

- [Buttons] Decreased Default Supplementary button minimum width from 136px to 124px

### Documentation

#### Added

- Accordion component documentation

#### Changed

- [Card] Small clarification about component intractability
- [Status label] Small clarification about icon usage with the component

#### Fixed

- Added Search input component to the Component overview list (was missing in the previous release)

### Core

#### Fixed

- [Text input, Textarea] Fixed placeholder text color on Firefox (in [#342](https://github.com/City-of-Helsinki/helsinki-design-system/pull/342))

### React

#### Changed

- [Footer] Added `logoLanguage` prop to Footer component (in [#339](https://github.com/City-of-Helsinki/helsinki-design-system/pull/339))

#### Fixed

- [TextInput, TextArea, Combobox] Fixed placeholder text color on Firefox (in [#342](https://github.com/City-of-Helsinki/helsinki-design-system/pull/342))
- [Combobox] Fixed placeholder text alignment on Firefox (in [#342](https://github.com/City-of-Helsinki/helsinki-design-system/pull/342))

#### Added

- New component: Accordion (in [#331](https://github.com/City-of-Helsinki/helsinki-design-system/pull/331/files))
- New hook: `useAccordion` for implementing custom accordions (in [#331](https://github.com/City-of-Helsinki/helsinki-design-system/pull/331/files))

## [0.18.0] - December 8, 2020

### Design kit

#### Added

- [Form Components] Search field input symbols
- [Form Components] Search suggestion symbols
- [Form Components] Error summary symbols. These can be used to list all errors in a form when using a static validation approach.
- [Form Components] Error state for Checkbox, Radio button and Selection group symbols
- [Form Components] Success state for Text Input and Text Area symbols
- [Typography] Default link style for small sized medium body text

#### Changed

- Updated all HDS library files to Sketch 70 file version
- [Form Components] Renamed “Text field/01 Input/06 Fixed” to “Text field/01 Input/07 Fixed”
- [Typography] Default link text style colour from #0072c6 to #0000bf to ensure better contrast on varying backgrounds

#### Fixed

- [Form Components] Incorrect order numbering in TextInput example artboards

#### Removed

- [Form Components] Redundant internal symbols

### Documentation

#### Added

- Documentation for the SearchInput component
- Documentation for the Form validation pattern

#### Changed

- Updated Roapmap to reflect the current state and plans of the project

### Core

#### Changed

- [TextInput, TextArea] Error icon moved below the input next to the error text (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))

#### Added

- New component: Error summary (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- [Text input, textarea, checkbox, selection group] Added error text for validation error message (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- [Text input, textArea] Added success text (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))

### React

#### Changed

- [TextInput, TextArea] Error icon moved below the input next to the error text (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))

#### Removed

- Removed `aria-hidden` attribute from input required indicator ("\*") (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))

#### Added

- New component: ErrorSummary (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- New component: SearchInput (in [#317](https://github.com/City-of-Helsinki/helsinki-design-system/pull/317))
- Added examples of form validation using Yup and Formik (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- [TextInput, TextArea] Added `successText` prop for success state message (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- [TextInput, TextArea, Checkbox, SelectionGroup] Added `errorText` prop for validation error message (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- [TextInput, TextArea] Added `aria-describedby` input attribute to reference error text, success text and assistive text (in [#320](https://github.com/City-of-Helsinki/helsinki-design-system/pull/320))
- Visual regression tests using [Loki](https://loki.js.org/) (in [#323](https://github.com/City-of-Helsinki/helsinki-design-system/pull/323))
- Accessibility tests using `jest-axe` (in [#334](https://github.com/City-of-Helsinki/helsinki-design-system/pull/323))

## [0.17.0] - November 24, 2020

### Design kit

#### Changed

- Removed non-semantic rounded corners from HDS to more accurately match the brand guidelines
  - [Form Components] Changed corner radius from 2px to 0px in Checkbox symbols
  - [Form Components] Changed corner radius from 2px to 0px in Radio button symbols
  - [Form Components] Changed corner radius from 2px to 0px in Combobox symbols
  - [Form Components] Changed corner radius from 2px to 0px in Select symbols
  - [Form Components] Changed corner radius from 2px to 0px in Text field symbols

#### Fixed

- [Form Components] Fixed an issue in Checkbox + Label symbols where the label was scaled incorrectly when the checkbox status was overridden
- [Modals and Notifications] Fixed incorrect scaling in Notification/Inline/Default symbols
- [Typography] Incorrect black colour in some of the shared body text styles

#### Removed

- [Form Components] Removed redundant internal symbols

### Documentation

#### Added

- Link to Koros Core documentation to the Koros documentation page
- Koros Core to Component overview page
- Note about the Container component to Breakpoint token page
- Note about the Container component to Grid guideline page

### Core

#### Changed

- [Checkbox] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [Textarea] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [Text input] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))

#### Added

- New component: Koros (in [#318](https://github.com/City-of-Helsinki/helsinki-design-system/pull/318))
- New component: Container (in [#312](https://github.com/City-of-Helsinki/helsinki-design-system/pull/312))

### React

#### Changed

- [Checkbox] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [Combobox] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [Select] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [TextArea] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))
- [TextInput] Removed rounded corners (in [#319](https://github.com/City-of-Helsinki/helsinki-design-system/pull/319))

#### Fixed

- [Navigation] Added missing `aria-hidden` attribute to dropdown menu icon (in [#324](https://github.com/City-of-Helsinki/helsinki-design-system/pull/324))

#### Added

- New component: `Container` (in [#312](https://github.com/City-of-Helsinki/helsinki-design-system/pull/312))

## [0.16.1] - November 19, 2020

### React

#### Fixed

- [Navigation] Fixed language selector menu not closing after language is selected (in [#321](https://github.com/City-of-Helsinki/helsinki-design-system/pull/321))

## [0.16.0] - November 13, 2020

### Design kit

#### Added

- New library HDS Loaders
  - New component: Loading spinner
  - New component: Loading skeleton (implementation still missing)
- [Form Components] Added horizontal version of selection groups (both for checkbox and radio button)

#### Changed

- [Form Components] Checkbox + label symbols to use Smart layout
- [Form Componenst] Radio button + label symbols to use Smart layout

#### Fixed

- [Form Components] Disabled state radio button borders now use shared styles

### Documentation

#### Added

- Documentation for Loading spinner component
- Documentation for Tag component
- Documentation for Selection group component

#### Changed

- Added a link to Container component Storybook examples to Grid and Breakpoint documentation

#### Fixed

- Small fixes to Notification documentation subtitles
- Checkbox Playground examples are now interactable
- Radio button Playground examples are now interactable

### Core

#### Added

- New component: Loading spinner (in [#311](https://github.com/City-of-Helsinki/helsinki-design-system/pull/311))
- New component: Selection group (in [#292](https://github.com/City-of-Helsinki/helsinki-design-system/pull/292))

### React

#### Added

- New component: LoadingSpinner (in [#311](https://github.com/City-of-Helsinki/helsinki-design-system/pull/311))
- New component: SelectionGroup (in [#292](https://github.com/City-of-Helsinki/helsinki-design-system/pull/292))
- New component: Tag (in [#308](https://github.com/City-of-Helsinki/helsinki-design-system/pull/308))

#### Fixed

- [Accessibility] Added missing `aria-hidden` attribute to the icon in `Notification` component (in [#313](https://github.com/City-of-Helsinki/helsinki-design-system/pull/313))

## [0.15.1] - November 3, 2020

### Documentation

#### Changed

- Updated Supplementary button examples
- Added accordion and form validation to roadmap

### React

#### Fixed

- Fixed a stylesheet bundle issue with `Navigation` component, which caused invalid styles for mobile navigation with dropdown items.

## [0.15.0] - October 29, 2020

### Breaking changes

#### Design tokens

- Renamed colour tokens
  - `--color-coat-of-arms-blue` to `coat-of-arms`
  - `--color-coat-of-arms-gold` to `gold`
  - `--color-coat-of-arms-silver` to `silver`
  - `--color-[color name]-dark-50` to `--color-[color name]-dark`
  - `--color-[color name]-light-20` to `--color-[color name]-light`
  - `--color-[color name]-light-50` to `--color-[color name]-medium-light`
- Replaced tokens `-light-05` with `-light `
- Changed colour token values of `-light`, `-medium-light`, and `-dark`:
  - `--color-brick-light` to `#ffeeed`
  - `--color-brick-medium-light` to `#facbc8`
  - `--color-brick-dark` to `#800e04`
  - `--color-bus-light` to `#f0f0ff`
  - `--color-bus-medium-light` to `#ccccff`
  - `--color-bus-dark` to `#00005e`
  - `--color-coat-of-arms-light` to `#e6f4ff`
  - `--color-coat-of-arms-medium-light` to `#b5daf7`
  - `--color-coat-of-arms-dark` to `#005799`
  - `--color-gold-light` to `#f7f2e4`
  - `--color-gold-medium-light` to `#e8d7a7`
  - `--color-gold-dark` to `#9e823c`
  - `--color-silver-dark` to `#b0b8bf`
  - `--color-copper-light` to `#cffaf1`
  - `--color-copper-medium-light` to `#9ef0de`
  - `--color-copper-dark` to `#00a17d`
  - `--color-engel-light` to `#fff9db`
  - `--color-engel-medium-light` to `#fff3b8`
  - `--color-engel-dark` to `#dbc030`
  - `--color-fog-light` to `#e8f3fc`
  - `--color-fog-medium-light` to `#d0e6f7`
  - `--color-fog-dark` to `#72a5cf`
  - `--color-metro-light` to `#ffeee6`
  - `--color-metro-medium-light` to `#ffcab3`
  - `--color-metro-dark` to `#bd2f00`
  - `--color-summer-light` to `#fff4d4`
  - `--color-summer-medium-light` to `#ffe49c`
  - `--color-summer-dark` to `#cc9200`
  - `--color-suomenlinna-light` to `#fff0f7`
  - `--color-suomenlinna-medium-light` to `#ffdbeb`
  - `--color-suomenlinna-dark` to `#e673a5`
  - `--color-tram-light` to `#dff7eb`
  - `--color-tram-medium-light` to `#a3e3c2`
  - `--color-tram-dark` to `#006631`

#### React

- [Navigation] in ([#288](https://github.com/City-of-Helsinki/helsinki-design-system/pull/288))
  - The `animateOpen` prop was removed.
  - Replaced `menuCloseAriaLabel` and `menuOpenAriaLabel` props with a single `menuToggleAriaLabel` prop
  - The supported values for the `theme` prop were changed from `white` and `black` to `light` and `dark`.
  - [Navigation.Dropdown] The component was completely re-written. The old dropdown used a role="listbox" implementation that is intended be used in forms. It now uses a simple "menu button" implementation.
    - The component is still used the same way as before, but the supported props changed. The supported props can be seen [here](https://hds.hel.fi/storybook/react/?path=/docs/components-navigation--default) under the NavigationDropdown tab.
  - [Navigation.User] The dropdown used by the component was completely re-written for the same reason as above.
    - The component is still used the same way as before, but the supported props changed. The supported props can be seen [here](https://hds.hel.fi/storybook/react/?path=/docs/components-navigation--default) under the NavigationUser tab.
  - [Navigation.LanguageSelector] The component was completely re-written for the same reason as above.
    - The component no longer accepts options, instead it is used similarly as the `Navigation.Dropdown` component.
    ```tsx
    <Navigation.LanguageSelector label="FI">
      <Navigation.Item href="#" label="Suomeksi" />
      <Navigation.Item href="#" label="På svenska" />
      <Navigation.Item href="#" label="In English" />
    </Navigation.LanguageSelector>
    ```
    The supported props can be seen [here](https://hds.hel.fi/storybook/react/?path=/docs/components-navigation--default) under the NavigationLanguageSelector tab.
  - [Navigation.Row]
    - The prop `display` was renamed to `variant`, and the supported values for the prop were changed from `subNav` and `inline` to `default` and `inline`.
  - [Navigation.Search]
    - The `onSearchEnter` callback was renamed to `onSearch` as it can now be fired by pressing enter, or the search button.
    - The focus event is no longer passed in the `onFocus` and `onBlur` callbacks.
- [Combobox] Added a required prop - `toggleButtonAriaLabel` - that is used to describe the menu toggle button to screen readers. in ([#295](https://github.com/City-of-Helsinki/helsinki-design-system/pull/295))
- [TextArea] Replaced `tooltipOpenButtonLabelText` and `tooltipCloseButtonLabelText` props with a single `tooltipButtonLabel` prop. in ([#283](https://github.com/City-of-Helsinki/helsinki-design-system/pull/283))
- [TextInput] Replaced `tooltipOpenButtonLabelText` and `tooltipCloseButtonLabelText` props with a single `tooltipButtonLabel` prop. in ([#283](https://github.com/City-of-Helsinki/helsinki-design-system/pull/283))

## Design kit

### Added

- [Colours] New shared style for focus style on dark backgrounds
- [Navigation] New icon variant for Navigation dropdown options
- [Buttons] Icon left and icon right variants for all Small buttons.
- [Form Components] Added horizontal version of selection groups (both for checkbox and radio button)
- [Icons] Added new icons
  - cake (usage: birthday)
  - calendar-recurring
  - check-circle
  - drag (usage: draggable elements)
  - glyph-at
  - glyph-euro
  - layers
  - playback-play
  - playback-stop
  - playback-pause
  - playback-record
  - playback-next
  - playback-previous
  - playback-fastforward
  - playback-rewind
  - podcast
  - printer
  - refresh
  - rss
  - sliders (usage: filters)
  - sort
  - sort-ascending
  - sort-descending
  - sort-alphabetical-ascending
  - sort-alphabetical-descending
- [Icons] Added new icons fill-variants for better accessibility
  - error-fill
  - alert-circle-fill
  - info-circle-fill
  - check-circle-fill
  - cross-circle-fill
  - plus-circle-fill
  - minus-circle-fill
  - question-circle-fill

### Changed

- Updated design library files to Sketch version 69
- [Colour] Renamed colour tokens to value-agnostic light, light-medium and dark
- [Colour] Adjusted token values light, light-medium and dark colour to improve theming
- [Navigation] In mobile navigation menu, moved the language selection from the bottom of the menu to the top navigation bar
  - Fixed issues reported in the accessibility audit.
  - Updated example artboards to reflect new language selection position
- [Navigation] Changed "sign out" button to use Supplementary/Small/Text and Icon Left symbol instead of the only Text variant
- [Buttons] Increased the height of Small button variants by 8 pixels to comply with WCAG 2.5.5 Target Size.
- [Buttons] Changed the minimum symbol width of Small buttons variants to 44 pixels to ensure complying with WCAG 2.5.5 Target Size.
- [Buttons] Improved Small button variant symbol scaling
- [Buttons] Shortened the spacing between icon and label in Supplementary button from 8px to 4px.
- [Form Components] Checkbox + label symbols to use Smart layout
- [Form Components] Radio button + label symbols to use Smart layout

### Fixed

- [Form Components] Disabled state radio button borders now use shared styles
- [Form Components] Fixed small issues in Checkbox symbols
  - Fixed incorrect label spacing in Checkbox/Hover - selected
  - Fixed broken symbol link caused by Sketch 69 update in Checkbox/Unselected
- [Icons] Fixed legibility and pixel snapping of icons
  - microphone
  - microphone-crossed
  - volume-low
  - volume-high
  - arrow-up
  - arrow-right
  - arrow-left
  - arrow-down
  - arrow-undo
  - arrow-redo
  - angle-right
  - calendar-cross
  - clock-cross
  - check
  - download-cloud
  - display
  - cross
  - cross-circle
  - upload-cloud

### Removed

- [Colour] Removed color tokens -light-05

### Deprecated

- [Buttons] Supplementary button symbols without icons were deprecated and symbol will be completely removed in an upcoming release. This change was made to increase accessibility and usability of supplementary buttons.

## Documentation

### Added

- First HDS Pattern: Forms, documenting best practices and accessiblity considerations of designing and building forms with HDS
- [Tooltip] Component documentation
- [Card] Component documentation
- Documentation site content guidelines to the Contribution section

### Changed

- Updated all Component statuses in the Component overview
  - All components were marked Accessible
  - All components except Navigation and Footer were marked Stable
- [Button] Updated the documentation to reflect changes to Supplementary and Small buttons
- [Colour] Changed HDS Colour library documentation to match design and implementation
- [Icons] Icon visual assets documentation to match additions and changes in implementation
- Documentation site accessibility guidelines and statement
- Guidelines were updated to describe the basis of HDS accessibility as well as the process of ensuring accessibility.
- The accessibility statement was updated to list all currently known accessibility issues of the HDS documentation site. The reason for not fixing the issues was also stated.
- Updated Roadmap
- Updated What’s new section

### Fixed

- Fixed multiple broken links in the documentation site:
- Contribution page links on many pages
- Some Storybook links in the Component overview page
- Added links to dev.hel.fi site in Getting started, Contribution and Resources sections
- Added a small note about font purchase requirement for designers
- Changed the documentation page title to be dynamic (now includes the page name in the HTML title)

## Core

### Added

- [Icons] Added new icons
- New component: Card

### Changed

- Updated components to use the renamed tokens. in ([#282](https://github.com/City-of-Helsinki/helsinki-design-system/pull/282))
- [Button] Changed the minimum width and height of the `small` button. in ([#274](https://github.com/City-of-Helsinki/helsinki-design-system/pull/274))
- [Button] Shortened the spacing between icon and label in Supplementary button to 4px. in ([#274](https://github.com/City-of-Helsinki/helsinki-design-system/pull/274))

## React

### Added

- [Icons] Added new icons. in ([#286](https://github.com/City-of-Helsinki/helsinki-design-system/pull/286))
- New component: Tooltip. in ([#283](https://github.com/City-of-Helsinki/helsinki-design-system/pull/283))
- New component: Card. in ([#276](https://github.com/City-of-Helsinki/helsinki-design-system/pull/276))
- [Navigation]
  - Added a prop - `titleAriaLabel` - that is used to describe the logo and service to screen readers. in ([#288](https://github.com/City-of-Helsinki/helsinki-design-system/pull/288))
  - [Navigation.Search] Added a prop - `searchButtonAriaLabel` - that is used to describe search button to screen readers. in ([#288](https://github.com/City-of-Helsinki/helsinki-design-system/pull/288))

### Changed

- Updated components to use the renamed tokens. in ([#282](https://github.com/City-of-Helsinki/helsinki-design-system/pull/282))
- [Accessibility] Added warning when using other than strings as `Checkbox` or `RadioButton` label. in ([#300](https://github.com/City-of-Helsinki/helsinki-design-system/pull/300))
- [Button] Set `iconLeft` or `iconRight` as required for supplementary buttons. in ([#274](https://github.com/City-of-Helsinki/helsinki-design-system/pull/274))
- [Button] Changed the minimum width and height of the `small` button. in ([#274](https://github.com/City-of-Helsinki/helsinki-design-system/pull/274))
- [Button] Shortened the spacing between icon and label in Supplementary button to 4px. in ([#274](https://github.com/City-of-Helsinki/helsinki-design-system/pull/274))
- [Combobox] The selection is now cleared if the input value doesn't match the selected value. in ([#295](https://github.com/City-of-Helsinki/helsinki-design-system/pull/295))
- [Combobox] The input value is now cleared if there's no selected item when the field is blurred. in ([#299](https://github.com/City-of-Helsinki/helsinki-design-system/pull/299))
- [Footer] The copyright text is now hidden if neither `copyrightHolder` or `copyrightText` is defined. in ([#298](https://github.com/City-of-Helsinki/helsinki-design-system/pull/298))
- [Navigation] This update contains many accessibility improvements and bug fixes to the component. in ([#288](https://github.com/City-of-Helsinki/helsinki-design-system/pull/288))
  - The language selector is now always visible in the header. It used to be displayed at the bottom of the menu in mobile
  - The search now needs to be activated when using a keyboard. It used to be activated when the search button received focus
  - The search icon in the input for the `Navigation.Search` component was changed to a button
  - The mobile menu toggle now uses the correct aria attributes

### Fixed

- [Navigation] Fixed an issue where the `className` prop for `Navigation.Item` wasn't applied when the component was used inside the `Navigation.Row` component. in ([#288](https://github.com/City-of-Helsinki/helsinki-design-system/pull/288))

## [0.14.0] - October 15, 2020

### Core

#### Changed

- [Icons] Added `role="img"` to all icons. in ([#268](https://github.com/City-of-Helsinki/helsinki-design-system/pull/268))
- [Notification] Changed wrapping HTML element from `div` to `section`. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))
- [Notification] Added `role="alert"` for toast notifications. Removed `role` attribute from inline notifications. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))
- [Notification] Added `role="heading"` and `aria-level="2"` to the notification label. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))

#### Removed

- [Checkbox] Removed redundant aria-checked (already using `type="checkbox"`). in ([#271](https://github.com/City-of-Helsinki/helsinki-design-system/pull/271))
- [Radio button] Removed redundant aria-checked (already using `type="radio"`). in ([#271](https://github.com/City-of-Helsinki/helsinki-design-system/pull/271))

### Design kit

#### Added

- New component: Footer
- New component: Tag (documentation coming soon)
- New component: Card (implementation coming soon)
  - Example card layouts (Card on top of a photo, Image card)
- New component: Placeholders
  - Image placeholder (e.g. for a blog post which is missing the thumbnail image)
  - Avatar placeholder (e.g. for a user that is missing an avatar)
- New version of Multiselect Dropdown component. The multiselect component was divided into two separate components; Select and Combobox. Select will act like the old implementation, but it does not offer filtering. Combobox will work similarly, but it will include filtering. This change was made for accessibility reasons. Separating the implementation was needed to make keyboard and screen reader use working well and according to standards.

#### Changed

- HDS Library symbol naming and structure standardized to follow new [HDS Sketch guidelines](https://hds.hel.fi/contributing/design#guidelines-for-hds-design-library-files). This includes naming changes to most symbols but below you can find a list of the most important changes.
  - Internal (only used in HDS libraries) symbols are now grouped in x_Parts symbol folder
  - Internal (only used in HDS libraries) section symbols are now grouped in x_Sections symbol folder
  - Renamed and rearranged multiple symbol showcase artboards
  - [Buttons] Changed local text style in Button 02 Secondary hover states to use shared style
  - [Navigation] Changed symbol folder hierarchy for easier symbol swapping
  - [Modals and Notifications] Changed layer order in symbols to match layout
  - [Modals and Notifications] Fixed sub-pixel positioning in Default Alert Toast
  - [Typography] Added text styles used in HDS Footer: `Body S - Medium - 05 Link - Black` and `Body S - Medium - 05 Link - White`
- Renamed "HDS Text and Photo" library to "HDS Cards"
- [Cards] Moved current "Text+Photo" symbols to new "Example card layouts" page
- [Cards] Converted current "Text+Photo" symbols to use new Card symbols
- [Cards] Renamed "Text+Photo" symbols to "Card on top of a photo"
- [Form Components] Replaced old checkbox symbols in Multiselect with current symbols
- [Form Components] **Old Multiselect Dropdown symbols were moved to xx_Deprecated category.** These will be removed in future updates, but you may continue to use them if you do not have time to upgrade to the new design.
- [Form Components] Updated Dropdown option hover style to use brand colours. Same style is also used when browsing the options with keyboard.
- [Form Components] Symbolized error text (was previously a styled Assistive text)
- [Form Components] Moved the error icon from inside the input to the front of the error text.
- [Form Components] Added assistive text below the error description in all related component error states. This change was made to increase accessibility in situations where assistive text is essential information to fix input errors.
- [Form Components] Updated Dropdown symbol showcase artboards to reflect new changes and features.
- [Navigation] Added 2 Rows variant to 02 Dark
- [Navigation] Added Mobile sizes open variant to 02 Dark
- [Navigation] Renamed some layers to better match their usage

#### Removed

- [Form Components] Unnecessary overrides from Dropdown option symbols
- [Navigation] Redundant folders from Navigation symbols

### Documentation

#### Added

- Footer documentation
- [Icons] Added a recommendation to use aria-hidden="true" instead of role="presentation
- [Logo] Added guidelines for adding aria-labels for logos and service names

#### Changed

- Made improvements to focus colour guideline in Colour token page
- Made documentation page titles dynamic (now titles also feature page names)
- [Dropdown] Updated Dropdown documentation to reflect implementation changes
- [Dropdown] Made improvements and clarifications to the Dropdown accessibility documentation

#### Removed

- Broken mailto-link from the Support page

### React

#### Added

- Footer component. in ([#253](https://github.com/City-of-Helsinki/helsinki-design-system/pull/253))

#### Changed

- [Dropdown] The Dropdown component has gone through a complete overhaul, and the component was divided into two components; Select and Combobox. in ([#258](https://github.com/City-of-Helsinki/helsinki-design-system/pull/258))
- [Icons] Added `role="img"` to all icons. in ([#268](https://github.com/City-of-Helsinki/helsinki-design-system/pull/268))
- [Koros] Added `aria-hidden="true"` to the wave SVG. in ([#269](https://github.com/City-of-Helsinki/helsinki-design-system/pull/269))
- [Logo] Added `role="img"` to logo SVG. in ([#272](https://github.com/City-of-Helsinki/helsinki-design-system/pull/272))
- [Navigation] Added `role="search` to Navigation search wrapping div. in ([#270](https://github.com/City-of-Helsinki/helsinki-design-system/pull/270))
- [Notification] Changed wrapping HTML element from `div` to `section`. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))
- [Notification] Added `role="alert"` for toast notifications. Removed `role` attribute from inline notifications. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))
- [Notification] Added `role="heading"` and `aria-level="2"` to the notification label. in ([#273](https://github.com/City-of-Helsinki/helsinki-design-system/pull/273))

#### Fixed

- [Navigation] Fixed an issue where search appeared below navigation links in the mobile menu. in ([#270](https://github.com/City-of-Helsinki/helsinki-design-system/pull/270))

#### Removed

- [Checkbox] Removed redundant aria-checked (already using `type="checkbox"`). in ([#271](https://github.com/City-of-Helsinki/helsinki-design-system/pull/271))
- [Radio button] Removed redundant aria-checked (already using `type="radio"`). in ([#271](https://github.com/City-of-Helsinki/helsinki-design-system/pull/271))

#### Deprecated

- [Dropdown] The `Dropdown` component has been deprecated and will be removed in a future release, please use `Select` or `Combobox` instead. in ([#258](https://github.com/City-of-Helsinki/helsinki-design-system/pull/258))

## [0.13.3] - October 5, 2020

### Documentation

### Added

- lang attributes for Finnish colour names in Colour documentation Brand colour table
- lang attributes for verbose language description examples in Localisation guidelines
- Title attributes to front page image links (could not repeat the original issue of reading alt tags in wrong language)
- h3 headings after h2 “Usage” in component documentation pages, that missed a h3 heading level

#### Changed

- Moved Contribution category above Resources page in documentation site navigation
- Updated the roadmap to reflect new beta release plans and accessibility work
- Markdown links to Link component with external prop for links that open an new window
- component documentation code example h5 headings to h4
- component documentation code example heading text "React:" to "React code example:"
- component documentation code example heading text "Core:" to "Core code example:"

#### Fixed

- Japanese language code JP to JA in Localisation guidelines
- Spanish language code SP to ES in Localisation guidelines
- Insufficient link text "Here" to more descriptive in Logo guidelines
- Insufficient link text "filterable" to more descriptive "filterable variant" and added alt tag in Dropdown documentation
- Fixed `<b>` tags to `<strong>`
- Fixed `<i>` tags to `<em>`

#### Removed

- Removed the link to #designsystem-dev Slack channel in Support page (does not exist anymore)
- Removed a text about issue labeling in Support page (mentioned label does not exist anymore)

### React

#### Added

- Added a CommonJS bundle back to the package. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))

#### Fixed

- Fixed the wrong `sideEffects` value that caused the core base styles to be tree shaken in CRA production builds. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))
- [Navigation] Fixed the wrong maximum width of the component. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))
- [Dropdown] Fixed the label font weight. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))
- [TextArea] Fixed the label font weight. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))
- [TextInput] Fixed the label font weight. in ([#265](https://github.com/City-of-Helsinki/helsinki-design-system/pull/265))

## [0.13.2] - September 21, 2020

### Documentation

#### Added

- Sketch file and symbol guidelines to the Contributing section
- Logo component documentation page
- HDS Colour contrast accessibility examples and guidelines
- Localisation guidelines

#### Changed

- Improved styling of documentation site html elements to improve readability and visuals
- Search bar placeholder text

#### Removed

- Links to HDS Core Logo documentation (Logo is not implemented in HDS Core yet)

### React

#### Fixed

- [Navigation] Fixed an issue where the component didn't work correctly in production builds. in ([#255](https://github.com/City-of-Helsinki/helsinki-design-system/pull/255))
  - The problem was caused by the navigation component names getting mangled in production builds.

## [0.13.1] - September 9, 2020

### Documentation

#### Added

- First version of date and time format guidelines
- All components' statuses are now marked with labels. You can find the label explanations in the [Component overview page](https://hds.hel.fi/components#component-status)

#### Changed

- Updated For Designers section Abstract and Sketch screenshots

#### Fixed

- Fixed the core component storybook links

### React

#### Fixed

- Fixed typings for the `Button`, `Checkbox`, `RadioButton`, `TextArea` and `TextInput` components. in ([#240](https://github.com/City-of-Helsinki/helsinki-design-system/pull/240))
- [Dropdown] Fixed an issue where the label hover color couldn't be overridden for multiselect dropdowns. in ([#241](https://github.com/City-of-Helsinki/helsinki-design-system/pull/241))

## [0.13.0] - September 1, 2020

### Core

#### Breaking Changes

- [Notification] component was rewritten.
  - `.hds-notification--warning` was renamed to `hds-notification--alert`

#### Fixed

- [Checkbox] Fixed a bug where the label wasn't aligned correctly. in ([#226](https://github.com/City-of-Helsinki/helsinki-design-system/pull/226))
- [RadioButton] Fixed a bug where the label wasn't aligned correctly. in ([#226](https://github.com/City-of-Helsinki/helsinki-design-system/pull/226))

### Design kit

#### Added

- Navigation symbols
  - Separate symbols for light and dark background colors
  - Separate symbols for each breakpoint
  - Free form navigation symbol for service which do not follow HDS breakpoint tokens
- Modals and Notifications library back to the design kit
  - Inline notifications that are used within content. They can be configured to be closable.
  - Toast notifications that are animated into view from upper right or bottom. They can be configured to disappear automatically.
- New Tooltip design (implementation not yet released)

#### Changed

- [Notifications] Removed "WIP" text from "HDS Modals and Notifications" file name
- [Notifications] Separated notifications into two symbol groups; inline and toast
- [Notifications] Updated color of alert notification line (is now accessible on the background)
- [Notifications] Notification sizes are now named Large, Default and Small
- [Notifications] Small notifications (both Inline and Toast) now scale horizontally rather than vertically
- [Notifications] Title row now uses Smart layout. This which allows hiding icons if needed.

#### Fixed

- [Notifications] Multiple symbol scaling issues

### Design tokens

#### Changed

- Added fallback fonts to the default font token
- Updated the breakpoint and container width token values

| breakpoint token | old  | new  |
| ---------------- | ---- | ---- |
| xl               | 1224 | 1248 |

| container width token | old  | new  |
| --------------------- | ---- | ---- |
| xs                    | 304  | 288  |
| s                     | 560  | 544  |
| m                     | 752  | 720  |
| l                     | 968  | 944  |
| xl                    | 1200 | 1200 |

### Documentation

#### Added

- Documentation for all new (implemented) components; Navigation and Notifications
- New section: Data formats
- Currently includes initial guidelines for formatting date and time data

#### Changed

- Updated Breakpoints documentation with new breakpoint and container width values
- Updated Breakpoints documentation with new demonstration image

### React

#### Breaking Changes

- [Notification] component was rewritten. in ([#212](https://github.com/City-of-Helsinki/helsinki-design-system/pull/212))
  - DismissibleNotification was removed. Use the `dismissible` property instead.
  - The `labelText` prop was renamed to `label`
  - The supported types are now `info`, `error`, `alert` and `success`
  - Full list of supported props can be found [here](https://hds.hel.fi/storybook/react/?path=/docs/components-notification--default)

#### Added

- Navigation component. ([#197](https://github.com/City-of-Helsinki/helsinki-design-system/pull/197))
- Logo component. ([#197](https://github.com/City-of-Helsinki/helsinki-design-system/pull/197))

#### Changed

- Components are now bundled separately, making it possible to import only specific components instead of importing the whole package. in ([#229](https://github.com/City-of-Helsinki/helsinki-design-system/pull/229))
  - E.g. importing the `Button` component can now be done like this `import { Button } from 'hds-react/components/Button'`. Importing components directly could reduce the bundle size.
- Updated storybook. in ([#225](https://github.com/City-of-Helsinki/helsinki-design-system/pull/225))
  - Storybook should now load considerably faster.

#### Fixed

- [Dropdown] Reference equality comparison in multiselect mode. in ([#231](https://github.com/City-of-Helsinki/helsinki-design-system/pull/231))
  - Previously a selected option would be labeled as selected only if the selected items contained the exact same object. This could result in unexpected behavior for instance when a multiselect dropdown was used as a controlled component and its options list was not static.
- [Dropdown] Fixed focus issue when multiselect mode was enabled. in ([#222](https://github.com/City-of-Helsinki/helsinki-design-system/pull/222))
  - Fixed a bug where multi-select drop-downs retained their focus styles after pressing tab when the dropdown menu was open. Pressing tab now also correctly moves the focus to the next element in the tab order.
- [Checkbox] Fixed a bug where the label wasn't aligned correctly. in ([#226](https://github.com/City-of-Helsinki/helsinki-design-system/pull/226))
- [RadioButton] Fixed a bug where the label wasn't aligned correctly. in ([#226](https://github.com/City-of-Helsinki/helsinki-design-system/pull/226))

## [0.12.1] - August 19, 2020

### Core

#### Fixed

- [Button] Fixed wrong cursor being shown for buttons

### React

#### Fixed

- [Button] Fixed wrong cursor being shown for buttons

## [0.12.0] - August 14, 2020

### Core

#### Breaking Changes

- Removed all global styles that were applied by the base.css file. in ([#199](https://github.com/City-of-Helsinki/helsinki-design-system/pull/199))
  - There were some global styles applied by the `base.css` file to heading and button elements that were removed

#### Added

- Status label component. in ([#204](https://github.com/City-of-Helsinki/helsinki-design-system/pull/204))
- The core .css files are now available as minified and non-minified versions. in ([#201](https://github.com/City-of-Helsinki/helsinki-design-system/pull/201))
- Required field indicator styles to the Core text-input and textarea components. in ([#198](https://github.com/City-of-Helsinki/helsinki-design-system/pull/198))

### Design kit

#### Added

- Status label component
- [Typography] New heading scale guidelines artboard
- [Typography] Text style variants listing tables for Body and Headings
- [Koros] Example of using Koros with images

#### Changed

- [Typography] Heading font sizes from H1–H6 to heading level agnostic T-shirt sizes (XXS–XL), to allow adapting heading level scale to layout
- [Typography] Body sizes naming from Small, Default, Medium, Large to S,M,L,XL for consistency with overall HDS token naming convention and to help prevent possible confusion between the conflicting size-medium and weight-medium
- [Typography] Style naming and numbering model to help navigate the library
  - **Body/Heading** element level numbering removed as irrelevant
  - **Size** numbering changed from 01 etc. to the pixel size of the style (at default 16px rem value)
  - **Weight** numbering changed from 01 etc. to the equivalent CSS weight value:
    - 400 Regular
    - 500 Medium
    - 700 Bold
  - **Alignment** variant numbering changed to marking that differentiates the Alignment selection from Colour variant selection and visualises the effect this selection has on the text right in the name:
    - Left
    - Center
    - (••• Right if needed in the future)
  - **Colour and style** variant numbering changed to predefined structure:
    - 01 Black
    - 02 White
    - 03 Disabled
    - 04 Placeholder
    - 05 Link
    - 06 Error
    - 07 Success
    - Brand colour variants are listed without numbers
  - [Grids and Breakpoints] Small tweaks were done to breakpoint and container width tokens to allow wider outside margins in edge cases between breakpoints. Other than breakpoint-xl, breakpoints are untouched while container widths between xs and l were made slightly smaller. To see exact values changed, please refer to the design tokens package notes
  - [Colours] Changed UI helper colours to improve accessibility. Following tokens have been changed:
    - `alert-dark` from #986700 to #d18200
    - `info` from #007293 to #006b9
    - `info-light` from #dcf1f5 to #e5eff8
    - `info-dark` from #005b76 to #004f94
- [Form Components] Increased Dropdown options from 3 to 5. Excess options can be easily hidden via using Sketch's Smart Layout features
- [Form Components] Moved Dropdown component focus border behind dropdown rectangle background to reflect implementation
- [Form Components] Symbolized Dropdown options. This means changing Dropdown option state (from resting to selected for example) is now done via overriding the symbol
- [Koros] Improved Koros/M/ symbols colour override. Colour can now be changed with just one selection instead of two separate selections
- Library updates for all libraries dependent on HDS Koros

#### Fixed

- [Typography] Unified text style line heights

#### Removed

- [Notifications] Temporarily removed Modals and Notifications library. New notifications will be added in the next update, and they will replace the old implementation

#### Known issues

- Some elements (e.g. buttons) do not resize correctly if the label is changed. This is due to a bug in Sketch related to Smart Layout. We are working with Sketch to try to resolve this issue

### Design tokens

#### Breaking changes

- Removed all component specific tokens. in ([#203](https://github.com/City-of-Helsinki/helsinki-design-system/pull/203))
- Re-named the font-size design tokens to comply with the latest typography guidelines. in ([#189](https://github.com/City-of-Helsinki/helsinki-design-system/pull/189))
  - `fontsize-h-1` to `fontsize-heading-xl`
  - `fontsize-h-2` to `fontsize-heading-l`
  - `fontsize-h-3` to `fontsize-heading-m`
  - `fontsize-h-4` to `fontsize-heading-s`
  - `fontsize-h-5` to `fontsize-heading-xs`
  - `fontsize-subtitle` to `fontsize-heading-xxs`
  - `fontsize-body-small` to `fontsize-body-s`
  - `fontsize-body-default` to `fontsize-body-m`
  - `fontsize-body-medium` to `fontsize-body-l`
  - `fontsize-body-large` to `fontsize-body-xl`

### Changed

- UI helper colours to improve accessibility. in ([#192](https://github.com/City-of-Helsinki/helsinki-design-system/pull/192))

### Documentation Site

#### Added

- New issue templates and updated old ones to match HDS needs. in ([#188](https://github.com/City-of-Helsinki/helsinki-design-system/pull/188))

### Changed

- Documentation site layout improvements. in ([#191](https://github.com/City-of-Helsinki/helsinki-design-system/pull/191))
- Roadmap page updated to match the current plan. Content also now matches the GitHub repo [Project board](https://github.com/City-of-Helsinki/helsinki-design-system/projects/1). in ([#187](https://github.com/City-of-Helsinki/helsinki-design-system/pull/187))

### Fixed

- Removed unnecessary dot from HDS mail address. in ([#208](https://github.com/City-of-Helsinki/helsinki-design-system/pull/208))
- Incorrect px value of spacing-xs token in documentation page. in ([#193](https://github.com/City-of-Helsinki/helsinki-design-system/pull/193))
- Small correction to breakpoint token documentation. in ([#190](https://github.com/City-of-Helsinki/helsinki-design-system/pull/190))

### React

#### Breaking Changes

- Global styles were removed from hds-core. in ([#199](https://github.com/City-of-Helsinki/helsinki-design-system/pull/199))
  - hds-core is used as a dependency, so the change also affects the hds-react package

#### Added

- StatusLabel component. in ([#204](https://github.com/City-of-Helsinki/helsinki-design-system/pull/204))

### Changed

- Removed outdated example view from storybook. in ([#200](https://github.com/City-of-Helsinki/helsinki-design-system/pull/200))

## [0.11.3] - June 5, 2020

### React

#### Added

- [Notification][dismissablenotification] `className` prop for applying additional class names to the notification

## [0.11.2] - June 5, 2020

### Documentation site

#### Added

- Link to logo kit download to Visual elements/Logo page
- Statement to Accessibility page about which WCAG guideline version HDS follows

#### Changed

- Moved Resources page to upper navigation level for better visibility
- External links now include icon
- External links now open to a new tab
- "Work in progress" text now uses current implementation of Notification component
- "Coming soon" text no longer uses block quote (text contrast was not accessible)
- Names of links to Visual Identity Guidelines now clearly state the page title

#### Fixed

- Multiple typos
- Multiple links that pointed to old WCAG 2.0 now point to WCAG 2.1 version
- Blurry image on the Visual assets/Icons page

### React

#### Added

- [Dropdown] `selectedOption` prop for controlling the selected option(s) of a dropdown

#### Fixed

- Removed redundant style imports causing browser console warnings

## [0.11.1] - June 2, 2020

### Core

#### Fixed

- [Icons] Sizing bug

### React

#### Fixed

- [Icons] Sizing bug

## [0.11.0] - June 2, 2020

### Core

#### Breaking changes

- [Icons] The following icons were removed: `boots`, `doublelike`, `food`, `lips`, `read`, `tree`, `wine`. in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))
- [Icons] The following icons were renamed:

| Old name     | New name        |
| ------------ | --------------- |
| attention    | alert-circle    |
| calendar-add | calendar-plus   |
| close        | cross           |
| female       | person-female   |
| fill         | pen-line        |
| house        | house-smoke     |
| info         | info-circle     |
| language     | globe           |
| menu         | menu-hamburger  |
| person       | user            |
| smile        | face-smile      |
| tooltip      | question-circle |
| warning      | error           |

in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))

#### Added

- New icons. in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))
- [Icons] New classes for setting icon sizes. Available classes are `.hds-icon--size-xs`, `-s`, `-m`, `-l`, `-xl`. in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))

### Design tokens

#### Added

- Breakpoint tokens. in ([#153](https://github.com/City-of-Helsinki/helsinki-design-system/pull/153))
- Maximum content width tokens. in ([#153](https://github.com/City-of-Helsinki/helsinki-design-system/pull/153))

### Design kit

#### Changed

- Icons: All artboards to exportable
- Icons: Changed name of error-circle to error
- Icons: Removed unnecessary layer masks
- Grids and Breakpoints: Changed breakpoint guidelines to match token implementation

#### Fixed

- Icons: Fixed volume-mute cross shape
- Icons: Small optical corrections to angle icons
- Icons: Fixed small errors in documentation artboards

### Documentation site

#### Added

- Dropdown documentation page content
- Grid guidelines documentation
- Breakpoint design tokens documentation
- Icon usage documentation
- Icon component documentation
- Instructions for setting up HDS libraries to "Getting started" section
- Image of linking HDS libraries in Abstract
- Link to full release notes to "What is new" section
- Release badge to navigation sidebar
- Analytics

#### Changed

- Clarified radio button vs dropdown choice to radio button page
- Clarified instructions for setting up HDS libraries both for design kit and Abstract users
- Clarified link label naming so it is more obvious where the link leads

#### Fixed

- Multiple typos
- Minor punctuation errors and sentence structures
- Broken links
- Wrong version number in "What is new" section
- Stretching issues of multiple images

### React

#### Breaking changes

- [Icons] The following icons were removed: `IconBoots`, `IconDoubleLike`, `IconFood`, `IconLips`, `IconRead`, `IconTree`, `IconWine`
- [Icons] The following icons were renamed:

| Old name        | New name           |
| --------------- | ------------------ |
| IconAttention   | IconAlertCircle    |
| IconCalendarAdd | IconCalendarPlus   |
| IconClose       | IconCross          |
| IconFemale      | IconPersonFemale   |
| IconFill        | IconPenLine        |
| IconHouse       | IconHouseSmoke     |
| IconInfo        | IconInfoCircle     |
| IconLanguage    | IconGlobe          |
| IconMenu        | IconMenuHamburger  |
| IconPerson      | IconUser           |
| IconSmile       | IconFaceSmile      |
| IconTooltip     | IconQuestionCircle |
| IconWarning     | IconError          |

in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))

#### Added

- [Icons] `size` prop for defining the size of the icon. Available options are `xs`, `s`, `m`, `l` and `xl`. Size `s` is used by default. in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))
- [Icons] You can now pass any attributes supported by native SVG elements to the icon. Useful for defining `aria-` and `role` attributes. in ([#155](https://github.com/City-of-Helsinki/helsinki-design-system/pull/155))

#### Changed

- [Dropdown] Checking of whether an option is selected. in ([#159](https://github.com/City-of-Helsinki/helsinki-design-system/pull/159))

## [0.10.1] - May 26, 2020

### Documentation site

#### Fixed

- Link to GitHub

## [0.10.0] - May 26, 2020

### Documentation site

#### Added

- Added LargeParagraph -component for styling page summary paragraphs
- Added section for Visual assets (logo and icons)
- Added documentation for Icons
- Added documentation for all currently implemented components (Button, Checkbox, Koros, Radio button, Text fields and Text area)
- Added documentation for all currently implemented design tokens (Colours, Typography & Spacing)
- Added contact information to Support page
- Added new guidelines for contribution
- Initial content for product roadmap

#### Changed

- Site structure: Changed the order of sections in side navigation
- Site structure: About section now includes Resources and Support
- Site structure: Contribution is now its own section in the navigation
- Improved front page content
- Improved Introduction page content to work together with front page content
- Improved For designers page structure and content. Clarified setting up instructions.
- Improved For designers page structure
- Improved Accessibility and Using photographs guidelines structure and content
- Unified and improved Design tokens documentation (Colour, Spacing, Typography) structure and content to match together and with Component documentation.
- Moved files linked on Logo documentation page into separate static/assets folder
- Changed site logo from PNG to SVG

#### Fixed

- Multiple typos across the documentation
- Changed US english spelling to UK english across the page

#### Removed

- Multiple sections became redundant after content updates and were removed

### Design kit

#### Added

- Added first versions of components: Button, Checkbox, Koros, Radio button, Text field and Text area
- Added first versions of base libraries: Typography, Color, Spacing, Grids & Breakpoints
- Added first version of new icon library

### React

#### Added

- Dropdown component. in ([#141](https://github.com/City-of-Helsinki/helsinki-design-system/pull/141))
- [Checkbox] `label` prop which allows you to set the label as either a string or a React node. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [RadioButton] `label` prop which allows you to set the field label as either a string or a React node. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextArea] `label` prop which allows you to set the field label as either a string or a React node. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextArea] `required` prop which displays the label as required and sets the textarea element as required. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextInput] `label` prop which allows you to set the field label as either a string or a React node. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextInput] `required` prop which displays the label as required and sets the input element as required. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))

#### Deprecated

- [Checkbox] `labelText` prop in favour of the new `label` prop. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [RadioButton] `labelText` prop in favour of the new `label` prop. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextArea] `labelText` prop in favour of the new `label` prop. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))
- [TextInput] `labelText` prop in favour of the new `label` prop. in ([#145](https://github.com/City-of-Helsinki/helsinki-design-system/pull/145))

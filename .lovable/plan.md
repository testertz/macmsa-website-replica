# Recreate the MacMSA website

## Goal

Recreate the entire public website at https://macmsa.com/, keeping its original MacMSA branding, photos, and text. Match its appearance and user experience as closely as practical across desktop and mobile.

The target is a faithful recreation, not a redesign. Exact 100% identity cannot be guaranteed without access to the original source, all assets, and live service behavior.

## Scope

Recreate these public pages, which have been reviewed:

- Home
- About, including history, executive team, and directors
- What we do, including four pillars and team sections
- Events, including weekly navigation and past-event resources
- Podcast, including episode selection and listening options
- MIMC convention, including programme, speakers, film, and gallery
- Resources, including prayer spaces, calendar subscriptions, and student support
- Store
- Contact and requests
- Donate and support
- Membership and MSA Pass information
- Campaigns
- Al-Qalam magazine, including archive spreads and artwork galleries

Discover any additional public pages through the full navigation and footer during implementation and include them. External websites remain external destinations rather than being copied into this app.

## Implementation order

### 1. Complete the reference audit

- Capture full-page desktop and mobile views of every page, including the header and footer.
- Inspect menus, selected states, buttons, accordions, galleries, episode controls, event navigation, and contact-topic steps.
- Record exact fonts, colors, sizes, spacing, image crops, section backgrounds, borders, and visible animation behavior.
- Inventory original logos, photos, portraits, decorative patterns, and linked documents. Reuse original assets where available and authorized; do not replace community photographs with generated approximations.
- Verify how the contact flow finishes before deciding whether it opens email or submits a message.

### 2. Establish the shared visual foundation

- Create a TanStack Start web app.
- Reproduce the cream background, burgundy and gold accents, large serif headings, italic emphasis, rounded cards, and arched imagery seen on the homepage.
- Recreate the shared navigation, footer, buttons, cards, and mobile menu from the reference audit.
- Keep page addresses and section anchors consistent with the original website.

### 3. Recreate the complete homepage

- Match the opening headline, three arched photos, four quick-access cards, and curved burgundy prayer section.
- Recreate the remaining community, activities, portfolios, director, events, MIMC, campaigns, podcast, and involvement sections in their original order.
- Compare the result against reference screenshots before using its shared styling across the other pages.

### 4. Recreate every interior page

- Build each page using its original content, images, and distinctive layout.
- Preserve the convention and magazine pages' individual visual treatments rather than forcing them into a generic template.
- Keep the store and memberships in their observed coming-soon states; do not invent products or an active loyalty account system.

### 5. Reproduce user journeys

- Wire internal navigation, section links, mobile menus, FAQ controls, galleries, episode selection, and event browsing according to observed behavior.
- Preserve external destinations for donations, Rubric purchases and memberships, social accounts, podcast platforms, and magazine submissions.
- Reproduce media embeds where permitted, with a usable external-link fallback if a provider blocks playback.
- Reproduce prayer-calendar options and copy-link behavior. Verify the prayer source and calendar feed before connecting them; never invent current prayer times.
- Match the prayer widget's observed unavailable state if its official source cannot be accessed, retaining the Masjidbox link.
- If the original contact flow uses email, preserve that behavior. If it submits messages, use Lovable Cloud to store submissions and deliver notifications only after recipient ownership and authorization are confirmed. Do not silently send test submissions to MacMSA staff.

### 6. Validate fidelity and behavior

- Compare full-page screenshots at matching desktop and mobile widths and refine typography, spacing, images, and section boundaries.
- Exercise every public page, menu, internal anchor, gallery, contact path, FAQ, episode control, and event-navigation action.
- Check external link destinations and linked document availability without making purchases, donations, or real submissions.
- Verify keyboard operation, visible focus, readable contrast, and mobile overflow while preserving the original look.
- Run the project's checks and targeted behavior tests; resolve errors before marking the recreation complete.

## Technical details

- Framework: TanStack Start with reusable shared page elements and centralized content records for teams, episodes, galleries, and events.
- Original media should be stored through Lovable assets with project pointer files rather than committing large raw media files.
- Lovable Cloud is needed only if verified public behavior requires app-owned persistent data or message submission; external purchases and donations remain on their existing providers.
- Do not implement private administration, account access, payment collection, event check-ins, or MSA Pass balances merely because the public website describes them.
- No original private service credentials or source access are assumed.

## Boundaries and acceptance

- All discovered public pages are recreated, with original branding and content and no generic placeholder sections.
- Navigation and observable public interactions behave like the reference where they can be verified.
- Third-party services, changing schedules, and embedded media may prevent exact runtime parity. Any unavailable dependency or unverified behavior will be identified explicitly.
- Original branding and content are retained as requested; publishing requires the right to reuse those materials.
- Approval starts implementation of the plan, not automatic publication.
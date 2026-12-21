# Alpha Platinum Auto Broker Site

Static MVP for Rowtronic LLC DBA Alpha Platinum Auto Broker.

## Milestone

Alpha Platinum is being shaped as a serious business model: a virtual luxury auto showroom and procurement concierge that can help buyers source vehicles without owning a car lot or carrying inventory.

June 17 update: public site now includes the founder-service background, operations desk, Lance Johnson as Operations Manager, and the Georgia / South Florida sourcing lane concept.

Later June 17 update: the Virtual Showroom now appears before the About/service-background section so buyers see dream-car opportunities first. Header includes an EN/ES toggle scaffold for the upcoming bilingual pass.

June 19 update: EN/ES toggle now switches the main website copy, form labels, placeholders, select prompts, concierge flow, disclosures, footer, and inventory card UI. `app.js` is cache-busted in `index.html` for GitHub Pages updates.

Later June 19 update: added a compact Atlanta desk widget below the region strip with live Atlanta date, time, and current weather. Weather uses Open-Meteo's no-key public forecast endpoint and falls back gracefully if unavailable.

Brand update: added the Alpha Platinum logo stack. `alpha-platinum-mark.png` is used in the header and `alpha-platinum-logo.png` is used in the contact/business registry area.

June 20 update: added a secondary powered-by footer line for Rowtronic LLC web design and AI receptionist services.

Contact fix: corrected bilingual contact rewriting so Lance Johnson and the operations cell appear once in the business registry card.

June 21 update: replaced the native mobile select indicator with a custom light dropdown chevron so form arrows stay visible on dark fields in mobile browsers.

July 1 update: added the Maria AI Receptionist bridge section. The public website remains the premium showroom/intake front door, while Maria owns conversational buyer intake and prepares the shared lead packet for Rowtronic / Alpha Platinum review.

July 3 update: standardized the AI receptionist name to Maria and clarified the payment lane. Maria may explain Standard Concierge ($699) and Premium Concierge ($1,499), then route buyers to secure website Stripe checkout. Maria must never collect card details in chat.

July 15 update: tested an Institution Ready Protocol design layer for internal structure and compliance thinking.

July 16 update: removed the public Maria explainer and visible protocol language so the shopper experience stays focused on finding vehicles. The assistant now appears as a small concierge pop-up after a buyer clicks a showroom vehicle. Payment, lead ID, and routing logic should stay behind the scenes.

Later list: consider replacing the simple EN/ES toggle with a compact dropdown language selector that can support English, Spanish, Arabic, French, German, Portuguese, and other buyer-market languages.

September 4 update: added a Weekly Sourcing Spotlight followed by three Featured Sourcing Opportunities. The weekly cards now have their own editable list in `featured-targets.js`.

September 6 update: replaced the single email handoff link with an Email request chooser. Buyers can open a Gmail draft, open their configured email app, or copy/review the complete request. EN/ES instructions clarify that the visitor reviews the draft and presses Send in their email service. Clipboard denial reveals selectable request text. Editing or resetting the packet clears the old handoff links. WhatsApp continues to use +1 (678) 387-0355; Lance's listed operations cell remains +1 (518) 698-7516.

Email delivery boundary: these are visitor-sent drafts, not automatic email delivery. Gmail may require sign-in, and the email-app option requires a configured mail handler. A draft opening or copy success does not confirm that Alpha Platinum received the request. No mail-sending backend or verified payment-to-lead delivery was found connected in the reviewed website/prototype bridge. Those production integration checks remain open.

## Operations

- Operations Manager: Lance Johnson
- Cell: 518-698-7516

## Sourcing Regions

Georgia is the current sourcing focus. South Florida expansion is under development. Keep dealer prospect research and relationship evidence in the private operating file.

## Run Locally

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Then visit:

```text
http://127.0.0.1:4173/
```

## GitHub Pages Deployment

Recommended GitHub repo:

```text
alpha-platinum-auto-broker
```

Expected public URL after GitHub Pages is enabled:

```text
https://rasrohan.github.io/alpha-platinum-auto-broker/
```

Upload the contents of this folder to that repo, then enable GitHub Pages from:

```text
Settings -> Pages -> Deploy from a branch -> main -> /root
```

## Update Showroom Opportunities

Edit the `sourcingOpportunities` array in `app.js` to update the lower showroom grid.

## Weekly Sourcing Spotlight

Replace any of the three entries in [`featured-targets.js`](featured-targets.js) to update the Featured Sourcing Targets. Each card displays a **Sourcing Example** badge and passes the selected vehicle and target mileage to Maria. Use `EJ Weekly Sourcing Target Template.md` to collect the details for each refresh.

1. Keep three entries. For each, enter the year, make, model with trim, numeric maximum mileage, and a one-sentence note in English and Spanish. Use a year and make from the intake dropdowns so both the intake form and Maria can prefill them.
2. Describe the specification a buyer could ask us to find. The selling dealer confirms availability and final pricing for any match.
3. Increase `featured-targets.js?v=1` in `index.html` to the next version number. Publish both files together to refresh the public cards.
4. Check all three cards on the live site in EN and ES. Open each card’s request button and verify that Maria displays the correct vehicle and mileage.

## Intake Eligibility

The intake form requires the buyer to confirm:

- age 18 or older
- valid bank account or approved payment method
- valid government identification, such as passport or driver's license

Destination-country selection is for intake routing only. Export eligibility still requires compliance review, dealer documentation, and destination-country import checks.

## Vehicle Make, Model, And Fee Logic

The intake form uses a curated U.S.-market make dropdown and a model field with suggestions. Buyers can still type a model if it is not listed.

The intake also includes a preferred exterior color dropdown with a custom write-in option.

The form calculates the concierge fee lane from the buyer's intake details. The current budget rule is:

- $20,000-$34,999 target budget: Standard Concierge, $699 service fee only
- $35,000-$120,000 target budget: Premium Concierge, $1,499 service fee only
- $120,000+ target budget: team review, treated as Premium Concierge unless manually approved otherwise

When no clear budget has been entered yet, the form can still preview Premium Concierge when it detects:

- premium/luxury make
- premium or specialty model term
- higher budget band
- newer low-mileage target
- international destination

Example: `2024 Infiniti Q45`, `$35,000 - $60,000`, under `25,000 mi`, and an overseas destination is automatically classified as Premium Concierge.

## Maria AI Receptionist Bridge

Maria v1 stays focused on premium buyer intake:

- EN/ES greeting and buyer conversation
- missing-field collection
- eligibility and consent confirmations
- Standard vs Premium Concierge tier detection
- secure website/Stripe payment routing after tier detection
- copy-ready lead summary for Alpha Platinum review

Shared lead packet fields:

```text
full_name
email
phone_or_whatsapp
preferred_language
destination_country
destination_port_city
vehicle_year
vehicle_make
vehicle_model
budget_usd
maximum_mileage
preferred_color
purchase_timeline
must_have_specs
age_confirmed
bank_or_payment_method_confirmed
government_id_confirmed
consent_to_contact
likely_concierge_tier
handoff_route
lead_summary
```

## About Us Notes

Founder story material for the future About page:

- over 25 years of customer service experience
- bus driver experience with Adirondack and New York Transit in Albany, NY
- South Florida move in 2002
- Dish Network installer / lead technician for 9 years
- Atlanta, GA technician / dispatcher for Prime Rangers Inc. for over 16 years
- Alpha Platinum Auto Broker registered in Georgia in 2023 by founder and son Lance
- original international vehicle-sourcing idea traced back to a 2018 ATL Airport Uber conversation
- 2026 spark came from a friend regularly posting high-end vehicles for sale

## Activate Stripe

Create two Stripe Checkout payment links or server-generated Checkout session routes:

- Standard Concierge: `$699`
- Premium Concierge: `$1,499`

Paste the final URLs into `STRIPE_CHECKOUT_URLS` in `app.js`.

The website appends the generated APAB Lead ID to active Stripe Payment Links as `client_reference_id` and pre-fills buyer email when available. Standard ($699 USD) and Premium ($1,499 USD) are enabled. Verify the hosted USD amount before replacing either link. Confirm payment in Stripe and match it to the same Lead ID before starting work.

October 16 institution-ready update: prepared the site for `alphaplatinumautobroker.com` with production canonical/social metadata, a customer-facing Trust & Transaction Standards section, required terms/privacy/contact consent on the main intake, Maria privacy acknowledgement, Privacy Notice, Terms of Use, Accessibility statement, sitemap, robots file, web manifest, and a standard security contact. Added keyboard focus, skip navigation, and reduced-motion support. See `INSTITUTION-READY.md` for the owner/vendor acceptance gates that cannot be completed by public website code alone.

The legal-policy pages are operational drafts and must be reviewed by qualified counsel before final production acceptance. The website must not be represented as fully institution ready until the open legal, payment reconciliation, provider evidence, privacy operations, hosting security, and real-device testing gates are complete.

```js
const STRIPE_CHECKOUT_URLS = {
  standard: "https://checkout.stripe.com/...",
  premium: "https://checkout.stripe.com/..."
};
```

The full intake prepares a buyer-sent email and presents checkout separately. Both use the same APAB Lead ID. A staff member can match the received email to the Stripe record during manual review. Production automation still requires a durable lead store and verified payment confirmation.

The Refund Policy is at `refunds.html`. The main intake and Maria display the two refund terms and link to the full policy before Stripe. For direct Payment Link visitors, Stripe can also require acceptance of the business terms when the Terms URL is set in Stripe Public details. See [Stripe’s Payment Link terms settings](https://docs.stripe.com/payment-links/customize#collect-agreement-to-your-terms-of-service).

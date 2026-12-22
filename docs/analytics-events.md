# Site events

What each analytics event means, and what it does not mean. Code: `src/lib/frameFreeEvents.ts`.

## Properties

The Vercel Pro plan records two custom properties per event (eight with the Web Analytics Plus add-on), so every event carries exactly two:

| Property | Holds | Example |
|---|---|---|
| `cta` | Event schema version and the fixed placement identifier | `ff1:home_hero` |
| `touch` | First touch and latest campaign, each as source/medium/campaign plus landing path | `f:linkedin/social/frame-free-launch/free/\|l:direct/none/none/` |

Campaign values come only from `utm_source`, `utm_medium` (or `gs_channel`), `utm_campaign` and `utm_content`. A value is kept only if it is on the allowlists in `src/data/campaigns.ts`; any other value is recorded as `other`. Pattern filters were tried first and let disguised email addresses, names and tokens through, so the allowlist is the mechanism. **Add a campaign's id to `src/data/campaigns.ts` before its links go out**, or its events will read `other`. The landing path is kept only as the top-level site section (`/other` for anything else). The typed email address and any decision text are never passed to analytics at all.

The served PDF is identified per deployment by its SHA-256 in `src/data/frame-free-release.json`, checked at build time by `scripts/pdf-manifest.mjs`.

## Events

| Event | Fires when | Means | Does not mean |
|---|---|---|---|
| `GreenSquare Free Signup Attempt` | A valid address is submitted | A capture was attempted | Anything was accepted |
| `GreenSquare Free Signup Success` | `/api/subscribe` accepts the request | Resend accepted the confirmation email, to send now or after the daily reset | The email arrived, or the address is confirmed |
| `GreenSquare Free Signup Error` | The function or Resend refuses, the network fails or 20 seconds pass | The request failed | The visitor gave up |
| `frame_free_confirmed` | `/api/confirm` accepts the link | A sign-up: the address is confirmed and on the Frame list | The PDF was opened |
| `frame_free_pdf_ready` | `/confirm/` shows the download | Delivery was offered | The file was downloaded |
| `frame_free_pdf_requested` | A Download or Open PDF link is activated | The file was requested | The file was saved or read |
| `frame_free_start_viewed` | The /start/ page loads | Guidance was viewed | A chat was started |
| `frame_free_starter_copied` | The clipboard write succeeds | The starter was copied | It was pasted or used |
| `frame_free_example_selected` | A decision situation link is followed | Interest in that situation | Relevance was confirmed |
| `frame_pro_waitlist_attempt` | A valid address is submitted on the waitlist form | A waitlist request was attempted | Anything was accepted |
| `frame_pro_waitlist_success` | `/api/subscribe` accepts the request | Resend accepted the confirmation email | The address is confirmed, or the person will buy |
| `frame_pro_waitlist_error` | The function or Resend refuses, the network fails or 20 seconds pass | The request failed | The visitor gave up |
| `frame_pro_waitlist_confirmed` | `/api/confirm` accepts the link | The address is confirmed and on the early access list | The person will buy |

The three signup event names keep the retired product name on purpose: they are the keys of a running time series.

## Counting people

Resend is the record of confirmed contacts, in two segments: Frame, and Frame Pro early access. An address that was never confirmed is not stored as a contact. Someone who confirms twice is one contact in Resend and two `frame_free_confirmed` events here, so count sign-ups in Resend.

Vercel's anonymous visitor identifier resets daily, so event counts cannot be joined to contacts or deduplicated across days. `frame_free_pdf_requested` counts presses of the download button, not people, and misses copies opened from the email. Links to `/confirm/` and `/unsubscribe/` carry a private token, which `BaseLayoutV2.astro` removes before any page view is sent.

# Prototype audit
Published source: https://bank-assistant-chatbot.lovable.app (observed via browser).

| Observed issue | Reproduction | Redesign |
|---|---|---|
| Incorrect quick-action destination | Open New Account advertises Counter 2 but opens online video KYC with no token required. | Every shortcut opens its intended service. User explicitly chooses branch or digital route. |
| Incomplete localization | Select Marathi. Main heading, quick-action descriptions and several service names remain English. | All UI strings and 15 service records include English, Hindi and Marathi. |
| Missing visible feedback | Type “मला पैसे जमा करायचे आहेत” in Marathi search and submit. No visible result immediately after submission. | Unicode-aware deterministic matching, results list and visible no-match/empty-input messages. |
| Inconsistent token copy | Account shortcut advertised a counter, but digital result offered “Issue another token” when no token was required. | Digital paths finish without token; branch token is explicit and simulated. |
| Dense entry page | Five wide shortcuts plus repeated service lists, an empty recent-actions panel and FAQs. | Responsive grids, no recent-action history, clear search and explicit service choices. |

## Scope
Original private editor/source code could not be accessed; review was of the published UI, not its implementation. The redesign is new code. Real branch values, bank-specific document requirements, live queues, banking integrations and speech voice availability are not verified. No actual transaction or card block is performed.

# Software requirements specification

The supplied Word specification defines the [20 acceptance cases](04-cases.md) below. Source-derived behaviors are identified separately. No additional business approval is assumed.

| ID | Specified, observable requirement | Cases |
|---|---|---|
| R1 | A local GET of the home page returns 200 and HTML. | 01 |
| R2 | Seven desktop destinations have unique targets. The hero targets the menu. The labelled mobile toggle starts collapsed. | 02–04 |
| R3 | Four named featured burgers appear once. Classic costs Rs. 650 and Boss Rs. 950. A VIEW FULL MENU button exists. | 05–08 |
| R4 | Four card links address the configured WhatsApp recipient. The spicy message retains its ampersand and price. Combo and delivery messages convey the specified order. | 09–12 |
| R5 | The address includes Main Road and Nowgam. Directions and the titled map share the specified coordinates. Instagram identifies a restaurant profile. | 13–16 |
| R6 | Both prescribed JPEGs and the advertised preview image are available. The unknown path returns 404. | 17–20 |

## Source-derived expectations

Navbar links scroll to content and the mobile drawer closes on selection. MenuSection opens a dismissible COMPLETE MENU overlay containing four burgers and two extras. MenuCard opens an encoded order in another tab. These observations guide the browser tests. Changes to the menu inventory may require review of the six-item assertion.

MenuCard and the other order links consistently use `923063250741`. The local environment records this configuration independently of the rendered HTML. Ownership has not been verified. No approved Instagram handle was supplied. Matching a profile-shaped path cannot establish ownership. The coordinates are compared literally without geocoding the address.

## Automation constraints

Use the production build, independent expectations, local HTTP and isolated browser traffic. Persist results on failure. Require a successful run before release packaging on main. Production changes require separate approval.

# Detailed HTTP cases and execution record

Each heading retains the original ID. The reference line gives the requirement, category, priority and earlier lab case. Results come from the five Newman JUnit files under [evidence](evidence/). TC-16 maps to DEF-01, TC-19 to DEF-02 and the temporary TC-06 failure to DEMO-01.

## TC-01: Home page availability

R1; Positive; Priority: High; Source: TC-01

**Request** GET {{baseUrl}}/

**Data** GET {{baseUrl}}/

**Procedure** Send the request. Check the HTTP status and Content-Type header.

**Expected** HTTP 200; Content-Type includes text/html; HTML body is returned.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-02: Navigation section destinations

R2; Positive; Priority: High; Source: TC-04

**Request** GET {{baseUrl}}/

**Data** GET /; #home, #menu, #combo, #about, #delivery, #location, #contact

**Procedure** Inspect desktop navigation href values and the corresponding element IDs.

**Expected** All seven fragment links exist and each resolves to exactly one matching section ID.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-03: Hero menu shortcut

R2; Positive; Priority: Medium; Source: TC-05

**Request** GET {{baseUrl}}/

**Data** GET /; hero link #menu

**Procedure** Find the hero section and inspect its menu shortcut href.

**Expected** Hero menu shortcut points to #menu and the target section exists.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-04: Initial mobile navigation state

R2; Positive; Priority: Medium; Source: TC-06

**Request** GET {{baseUrl}}/

**Data** GET /; Toggle Navigation Menu

**Procedure** Find the labelled mobile navigation toggle and inspect aria-expanded.

**Expected** Toggle has an accessible label and aria-expanded="false" in the initial HTML.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-05: Featured burger selection

R3; Positive; Priority: High; Source: TC-07

**Request** GET {{baseUrl}}/

**Data** GET /; FORGE CLASSIC, FORGE BOSS, CHICKEN FILLET, HOT & SPICY

**Procedure** Inspect menu card headings. Count each expected burger name.

**Expected** All four expected burgers appear once as menu card headings.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-06: Forge Classic price

R3; Positive; Priority: High; Source: TC-08

**Request** GET {{baseUrl}}/

**Data** GET /; FORGE CLASSIC, Rs. 650

**Procedure** Locate the FORGE CLASSIC card and read its displayed price.

**Expected** The FORGE CLASSIC card displays Rs. 650.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Fail | Pass | Pass |

## TC-07: Forge Boss price

R3; Positive; Priority: High; Source: TC-09

**Request** GET {{baseUrl}}/

**Data** GET /; FORGE BOSS, Rs. 950

**Procedure** Locate the FORGE BOSS card and read its displayed price.

**Expected** The FORGE BOSS card displays Rs. 950.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-08: Full menu control

R3; Positive; Priority: Medium; Source: TC-10

**Request** GET {{baseUrl}}/

**Data** GET /; VIEW FULL MENU

**Procedure** Inspect the menu section for a button with the expected label.

**Expected** A button labelled VIEW FULL MENU is present in the HTML.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-09: Restaurant order recipient

R4; Positive; Priority: High; Source: TC-11

**Request** GET {{baseUrl}}/

**Data** GET /; four burger order links; configured number

**Procedure** Extract each card order URL. Compare its host and recipient with the configured restaurant number.

**Expected** All four links use wa.me and the configured restaurant number.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-10: Special character in order message

R4; Edge case (encoding); Priority: High; Source: TC-12

**Request** GET {{baseUrl}}/

**Data** GET /; HOT & SPICY, Rs. 530

**Procedure** Extract the HOT & SPICY link. Parse and decode its text parameter as a single value.

**Expected** The decoded message retains HOT & SPICY and Rs. 530, without truncation at the ampersand.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-11: Combo order message

R4; Positive; Priority: High; Source: TC-13

**Request** GET {{baseUrl}}/

**Data** GET /; Burger + Fries + Drink

**Procedure** Extract the combo WhatsApp URL and decode the message text.

**Expected** The message includes Burger, Fries and Drink.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-12: Delivery order message

R4; Positive; Priority: High; Source: TC-14

**Request** GET {{baseUrl}}/

**Data** GET /; delivery order link

**Procedure** Find the delivery section WhatsApp link. Decode its message text.

**Expected** The message identifies a delivery order request.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-13: Branch address

R5; Positive; Priority: Medium; Source: TC-15

**Request** GET {{baseUrl}}/

**Data** GET /; Main Road, Nowgam

**Procedure** Find the location section and inspect its address text.

**Expected** The address includes Main Road and Nowgam.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-14: Map directions coordinates

R5; Positive; Priority: High; Source: TC-16

**Request** GET {{baseUrl}}/

**Data** GET /; 31.439583,74.282139

**Procedure** Extract the directions URL; decode its query and compare the coordinate pair.

**Expected** Directions link contains the exact documented latitude and longitude.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-15: Embedded location map

R5; Positive; Priority: Medium; Source: TC-17

**Request** GET {{baseUrl}}/

**Data** GET /; location iframe; 31.439583,74.282139

**Procedure** Inspect the location iframe title and source URL. Decode and compare its coordinates.

**Expected** A titled iframe is present and its source contains the documented coordinate pair.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-16: Instagram restaurant profile

R5; Positive; Priority: Medium; Source: TC-18

**Request** GET {{baseUrl}}/

**Data** GET /; FORGE on Instagram

**Procedure** Find the labelled Instagram link. Parse its host and profile path.

**Expected** Link identifies a specific restaurant Instagram profile, not just the Instagram home page.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Fail | Fail | Fail | Fail | Fail |

## TC-17: Hero image availability

R6; Positive; Priority: Medium; Source: TC-19

**Request** GET {{baseUrl}}/images/4.jpg

**Data** GET {{baseUrl}}/images/4.jpg

**Procedure** Send the request. Inspect status and Content-Type.

**Expected** HTTP 200 and Content-Type image/jpeg.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-18: Classic product photo

R6; Positive; Priority: Medium; Source: TC-20

**Request** GET {{baseUrl}}/images/forge-classic.jpg

**Data** GET {{baseUrl}}/images/forge-classic.jpg

**Procedure** Send the request. Inspect status and Content-Type.

**Expected** HTTP 200 and Content-Type image/jpeg.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

## TC-19: Shared-link preview image

R6; Positive; Priority: Medium; Source: TC-23

**Request** GET {{baseUrl}}/

**Data** GET /; og:image (previously /images/hero-burger.jpg)

**Procedure** Extract og:image from the home page. Resolve its URL and request the referenced local asset.

**Expected** The referenced image returns HTTP 200 with an image Content-Type.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Fail | Pass | Pass | Pass | Pass |

## TC-20: Unknown page handling

R6; Negative; Priority: Medium; Source: TC-24

**Request** GET {{baseUrl}}/lab-missing-page-472

**Data** GET {{baseUrl}}/lab-missing-page-472

**Procedure** Request the deliberately nonexistent route and inspect the status.

**Expected** HTTP 404. This expected error counts as a passing test.

| Baseline | Regression | Mutation | Restored | Final |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | Pass |

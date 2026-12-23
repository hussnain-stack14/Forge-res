# Scenarios and test data

| Scenario | Input and method | Observation |
|---|---|---|
| First visit | GET /, then desktop and mobile contexts | HTML, seven fragment targets, collapsed toggle and navigable sections |
| Menu discovery | Hero VIEW MENU and VIEW FULL MENU | Scroll to Classic, open COMPLETE MENU, verify six entries and dismiss |
| Price and identity | FORGE CLASSIC, FORGE BOSS, CHICKEN FILLET, HOT & SPICY | Unique headings and exact Classic/Boss prices. Only the isolated demonstration substitutes Rs. 850 for Rs. 650. |
| Order composition | Four wa.me links, configured recipient, HOT & SPICY at Rs. 530 | Compare recipient and preserve one decoded message. A raw ampersand would split the parameter. |
| Other orders | Burger + Fries + Drink and delivery request | Inspect decoded combo and delivery text without sending |
| Find the branch | Main Road, Nowgam and 31.439583,74.282139 | Compare directions query and iframe q. Require a title. |
| Social profile | FORGE on Instagram | Validate host and a single profile path. Review identity with the owner. |
| Assets and errors | /images/4.jpg, /images/forge-classic.jpg, og:image and /lab-missing-page-472 | JPEG, JPEG, reachable image and expected 404 |

For manual Postman execution import both JSON files from `tests/postman`, select Forge-res local and run against `npm run build` followed by `npm start` on port 3000. Keep the environment local. Automated runs override only the base URL. No credentials, customer details or external API keys are needed.

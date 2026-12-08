# TESTING.md

R = 5: discount 10 % (3+ distinct items), service charge PKR 200 (non-empty plan), max qty = min(capacity, 7).
Fill the **Actual** and **Pass/Fail** columns after running each test in the browser.

| # | Test | Input / action | Expected result | Actual | Pass/Fail |
|---|------|----------------|-----------------|--------|-----------|
| 1 | Empty plan | Open planner.html | All money values 0.00, 0 distinct items, "Your plan is empty." | | |
| 2 | Add existing item again | Add Lahore Heritage Walk qty 2, add it again qty 3 | One row only, quantity 5 | | |
| 3 | Quantity at maximum | Add Skardu Adventure qty 6 (capacity 6) | Accepted | | |
| 4 | Quantity above maximum | Add Skardu Adventure qty 7; Islamabad Day Trip qty 4 (max 3) | Rejected with message showing the maximum | | |
| 5 | Discount: 2 vs 3 items | 2 distinct items, then add a 3rd | Discount 0.00 with 2 items; 10 % of subtotal with 3 | | |
| 6 | Remove item, discount ends | Remove one of the 3 items | Discount returns to 0.00 | | |
| 7 | Search mixed case + spaces | Type `   hUnZa  ` | Only Hunza Valley Tour shown | | |
| 8 | Search no matches | Type `xyz` | "No items match your search." shown; Show full list restores table | | |
| 9 | Budget equals total | Plan from manual test B, budget 37550 | "Exactly on budget." | | |
| 10 | Blank / zero / negative budget | Budget empty; `0`; `-5`; `abc` | Blank, negative, abc = invalid message; 0 = valid (over budget if plan non-empty, "Exactly on budget" if plan empty) | | |
| 11 | Invalid form submission | Name = spaces, bad email, age 70, past date, no destination, no extras | Errors beside each control; no summary | | |
| 12 | Valid submission then Reset | Fill valid dummy data, Submit, then Reset | Summary appears, then errors, summary and count (0 / 200) cleared | | |
| 13 | Add-on without tour | Add Airport Transfer to an empty plan | Rejected: "Add a tour before adding add-ons." | | |
| 14 | Clear plan confirm | Click Clear plan, press Cancel, then OK | Cancel keeps plan; OK empties it | | |
| 15 | Comments limit | Type 201 characters | Counter turns red, error on submit | | |

## Manual calculations

**A.** 2 x Hunza Valley (45,000) + 1 x Lahore Heritage Walk (3,500)
Subtotal = 90,000 + 3,500 = 93,500. Two distinct items, so discount = 0. Service = 200. **Total = 93,700.00**

**B.** 1 x Swat & Kalam (32,000) + 2 x Lahore Heritage Walk (7,000) + 1 x Airport Transfer (2,500)
Subtotal = 41,500. Three distinct items, so discount = 10 % = 4,150. Service = 200. **Total = 41,500 - 4,150 + 200 = 37,550.00**

Program result for A: ______ | for B: ______ | Match: ______

## Other checks (fill in)

- **Browsers tested:** ______ and ______. Differences observed: ______ (or "none observed").
- **Narrow screen (about 360 px):** tables scroll horizontally, two-column layout becomes one column. Result: ______
- **Console errors:** ______ (open DevTools > Console on all three pages).
- **HTML validation:** validate each page at https://validator.w3.org and paste or screenshot results. index.html: ______ planner.html: ______ registration.html: ______
- **do...while test:** run `node loop-practice.js`; expected totals 51000 and 0.

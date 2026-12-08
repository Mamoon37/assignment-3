# Design Note (one page)

**Name:** Mamoon Hafeez | **Roll No.:** 265 | **Topic:** Travel Agency

## Page sketches
Draw or paste a hand sketch of index.html, planner.html and registration.html here.

## Record structure
```js
{ id: 1, name: "Hunza Valley Tour", category: "Northern Tours",
  price: 45000, capacity: 10, description: "..." }
// selected item: { id, name, category, price, qty }
```

## Pseudocode
Write your own pseudocode for "add an item" and "calculate quotation" before you present this (the assignment requires it to be your independent work).

## Additional business rule
**Add-ons need a tour.** Hotel Upgrade, Airport Transfer and Travel Insurance cannot be added unless the plan already has a tour; removing the last tour removes the add-ons. Purpose: extras have no meaning without a trip. It changes behaviour in addToPlan() and removeFromPlan().

## DOM tree (quotation section)
```
section#quotation                (parent)
 ├─ h2                           (child, sibling of the p elements)
 │   └─ "Quotation"              (text node)
 ├─ p                            (child)
 │   ├─ "Distinct items: "       (text node)
 │   └─ span#distinct            (child element -> text node "0")
 ├─ p                            (sibling of the first p)
 └─ ... h3, label, input#budget, button#checkBudget, p#budgetResult
```

# Safar Tours - Interactive Booking and Budget Planner

**Name:** Mamoon Hafeez | **Roll No.:** 265 | **Section:** ______
**Repository:** ______ | **Live URL:** ______

R = 5 (last digit of 265): discount 10 %, service charge PKR 200, maximum quantity = smaller of capacity and 7.

## Explanation

HTML gives each page its structure: header, navigation, sections, tables and a form with fieldsets, legends and labels. CSS in the shared style.css controls the responsive layout and the state classes (.ok, .warn, .error, .valid, .invalid). JavaScript holds the logic, and the DOM connects everything: scripts read control values with .value, process the data, and write results back with .textContent, createElement() and classList, so pages update without reloading.

JavaScript placement: index.html has one inline handler (onclick showing a welcome alert) and an embedded script that calculates the summary (record count, lowest and highest price). planner.html and registration.html load external planner.js and registration.js after data.js, at the end of the body, so data and elements exist before use. The planner and form use addEventListener(); no action uses both styles.

Data structure: data.js holds `catalogue`, an array of nine objects {id, name, category, price, capacity, description} in three categories. The selected plan is a separate array of objects {id, name, category, price, qty}, so filtering the catalogue never changes the plan. Important functions are getMaxQty(), filterCatalogue(), addToPlan(), calculateQuotation(), checkBudget(), renderCatalogue() and renderPlan().

Parameters, return values and scope: calculateQuotation(items) receives the plan array and returns an object {subtotal, discount, service, distinct, total}. Its loop counter and running subtotal are local, so they cannot clash with the global plan variable and disappear when the function ends.

Numeric conversion: input values are strings, and "2" + "3" would give "23". The code uses Number() and Number.isInteger() before any arithmetic. checkBudget() compares the trimmed text with "" instead of testing truthiness, so a budget of 0 is accepted while blank or non-numeric input is rejected. If a price or quantity is invalid, calculateQuotation() throws an Error, which updateQuotation() catches and reports to the user.

Additional rule - add-ons need a tour: Hotel Upgrade, Airport Transfer and Travel Insurance only make sense with a trip. addToPlan() rejects an Add-ons item when hasTour() is false, and removeFromPlan() removes the add-ons when the last tour is removed. This prevents a meaningless quotation containing only extras.

DOM and events: getElementById() and querySelector() select elements; click events handle Add, Remove, Clear and budget buttons, input events drive live search, budget and character count, change events handle the category filter and plan quantities, and the form's submit and reset events handle validation. User text is always shown with .textContent, never innerHTML, and a direct .style.color change highlights the final total and the comment counter.

Limitation: the plan lives only in memory, so refreshing or leaving the page clears it, and the request form cannot send data because there is no server.

## Assistance Declaration

This project was generated with the help of an AI assistant (Claude by Anthropic). The code, data and documentation were produced by the assistant at my request and adapted for my roll number (R = 5). I must review, test and be able to explain all code, and my design note pseudocode, bug records and manual calculations are to be written by me. (Edit this paragraph to describe exactly what you checked and changed.)

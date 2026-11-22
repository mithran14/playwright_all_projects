# SauceDemo Core User Operations Test Plan

## Application Overview

A functional test plan for the SauceDemo demo storefront at https://www.saucedemo.com. Live exploration confirmed a login form with documented demo credentials, a six-product inventory with four sort choices, product detail pages, cart add/remove behavior, three required checkout fields, an order overview with item/tax/total values, and an order completion page. Cover exactly five independently runnable user operations. Begin each test in a fresh browser session with no authenticated user or cart data. Use standard_user / secret_sauce unless a test explicitly exercises invalid credentials; this is a public demo account. The demo displays the order summary, so use its displayed values as expected results rather than treating this as a real purchase.

## Test Scenarios

### 1. Core shopping operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with valid credentials and reject invalid credentials

**File:** `tests/saucedemo/sign-in-and-out.spec.ts`

**Steps:**
  1. Starting from a fresh session at https://www.saucedemo.com, inspect the login form and the documented accepted usernames/password shown on the page.
    - expect: Username and Password fields and a Login button are visible.
  2. Submit the login form with both fields empty.
    - expect: The user stays on the login page and an alert says the username is required.
  3. Enter invalid_user and wrong_password, then submit.
    - expect: The user stays on the login page and an alert reports that the username and password do not match a user.
  4. Enter standard_user and secret_sauce, then submit.
    - expect: The Products inventory page opens and displays six products.
  5. Open the navigation menu and select Logout.
    - expect: The session ends and the login page is displayed again.

#### 1.2. Browse inventory, sort products, and view product details

**File:** `tests/saucedemo/browse-and-sort-products.spec.ts`

**Steps:**
  1. Starting from a fresh session, sign in with standard_user / secret_sauce.
    - expect: The inventory page displays six products and the Sort products control.
  2. Select Price (low to high).
    - expect: Products appear in ascending price order; the least expensive item, Sauce Labs Onesie ($7.99), is first.
  3. Select Price (high to low).
    - expect: Products appear in descending price order; the highest-priced item, Sauce Labs Fleece Jacket ($49.99), is first.
  4. Select Name (A to Z), then Name (Z to A).
    - expect: Product names are ordered alphabetically in the selected direction.
  5. Open Sauce Labs Backpack by its name or image, inspect the detail view, and select Back to products.
    - expect: The detail view shows the selected product's image, name, description, $29.99 price, and Add to cart control; Back to products returns to inventory.

#### 1.3. Add, review, and remove items from the cart

**File:** `tests/saucedemo/manage-shopping-cart.spec.ts`

**Steps:**
  1. Starting from a fresh session, sign in with standard_user / secret_sauce and confirm the cart is empty.
    - expect: The cart badge is empty.
  2. Add Sauce Labs Backpack from its product detail page and add Sauce Labs Bike Light from inventory.
    - expect: Each added product changes to a Remove action and the cart badge shows two items.
  3. Open the cart and review its contents.
    - expect: The cart lists exactly the backpack and bike light, each with quantity 1 and the matching displayed prices; the badge shows two.
  4. Remove one item from the cart, then select Continue Shopping.
    - expect: The removed item is absent, one item remains, and Continue Shopping returns to inventory.
  5. Remove the remaining item from inventory and open the cart again.
    - expect: The cart badge is empty and no product rows remain in the cart.

#### 1.4. Validate checkout information and review order totals

**File:** `tests/saucedemo/checkout-information-and-review.spec.ts`

**Steps:**
  1. Starting from a fresh session, sign in, add Sauce Labs Backpack to the cart, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form displays First Name, Last Name, Zip/Postal Code, Cancel, and Continue.
  2. Submit the information form with all fields blank.
    - expect: Checkout does not advance and an alert reports that First Name is required.
  3. Enter Taylor for First Name and Tester for Last Name, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout does not advance and an alert reports that Postal Code is required.
  4. Enter 90210 for Zip/Postal Code and select Continue.
    - expect: The Checkout: Overview page opens with the backpack listed at quantity 1 and the displayed payment and shipping information.
  5. Check the summary totals for the backpack.
    - expect: Item total is $29.99, tax is $2.40, and total is $32.39; total equals item total plus tax.

#### 1.5. Place an order and verify completion

**File:** `tests/saucedemo/place-and-confirm-order.spec.ts`

**Steps:**
  1. Starting from a fresh session, sign in, add one Sauce Labs Backpack, then complete checkout with Taylor, Tester, and postal code 90210 until the order overview is shown.
    - expect: The overview contains only the backpack, with item total $29.99, tax $2.40, and total $32.39.
  2. Select Finish.
    - expect: The Checkout: Complete! page appears with the heading Thank you for your order! and an order-dispatched confirmation message.
  3. Verify the cart badge and select Back Home.
    - expect: The cart is empty and Back Home returns to the Products inventory page.

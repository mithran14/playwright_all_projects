# Leaftaps Login Functionality Test Plan

## Application Overview

User-facing test plan for Leaftaps login, based on direct Playwright inspection of https://leaftaps.com/opentaps/control/main.

## Test Scenarios

### 1. Leaftaps Login

**Seed:** `No seed file`

#### 1.1. LP-01: Login page loads successfully

**File:** `tests/leaftaps-login-load.spec.ts`

**Steps:**
  1. Open https://leaftaps.com/opentaps/control/main.
    - expect: Page title is "Leaftaps - TestLeaf Automation Platform".
    - expect: Heading "Leaftaps Login" is visible.
    - expect: Username textbox, Password textbox, and Login button are visible.
    - expect: Welcome text remains visible.

#### 1.2. LP-02: Valid username and password sign in successfully

**File:** `tests/leaftaps-login-valid.spec.ts`

**Steps:**
  1. On a fresh login page, enter Username=demosalesmanager and Password=crmsfa.
    - expect: Both fields accept the entered text.
    - expect: Password characters are masked while typing.
  2. Click Login.
    - expect: Page navigates to https://leaftaps.com/opentaps/control/login;jsessionid=<session-id>.
    - expect: Heading "Welcome Demo Sales Manager" is visible.
    - expect: CRM/SFA and Logout controls are visible.

#### 1.3. LP-03: Invalid username with valid password shows user-not-found error

**File:** `tests/leaftaps-login-invalid-username.spec.ts`

**Steps:**
  1. Enter Username=invalid_user and Password=crmsfa.
    - expect: Both fields contain the entered values.
  2. Click Login.
    - expect: Login remains unsuccessful.
    - expect: Heading "Leaftaps Login" remains visible.
    - expect: Text "The Following Errors Occurred:" is visible.
    - expect: Text "following error occurred during login: User not found." is visible.
    - expect: No success landing page is displayed.

#### 1.4. LP-04: Valid username with invalid password shows password error

**File:** `tests/leaftaps-login-invalid-password.spec.ts`

**Steps:**
  1. Enter Username=demosalesmanager and Password=wrong_password.
    - expect: Both fields contain the entered values.
  2. Click Login or submit with Enter.
    - expect: Login remains unsuccessful.
    - expect: Text "The Following Errors Occurred:" is visible.
    - expect: Text "following error occurred during login: Password incorrect." is visible.
    - expect: Welcome Demo Sales Manager heading is not displayed.

#### 1.5. LP-05: Invalid username and password remains unsuccessful

**File:** `tests/leaftaps-login-both-invalid.spec.ts`

**Steps:**
  1. Enter Username=invalid_user and Password=wrong_password.
    - expect: No credentials are accepted.
  2. Submit the form.
    - expect: The application stays on the login flow.
    - expect: A login error is visible.
    - expect: No successful landing page or Logout control is displayed.

#### 1.6. LP-06: Empty username and password show required-field errors

**File:** `tests/leaftaps-login-empty-both.spec.ts`

**Steps:**
  1. Leave both fields empty and click Login.
    - expect: Text "The Following Errors Occurred:" is visible.
    - expect: Text "username was empty reenter" is visible.
    - expect: Text "password was empty reenter" is visible.
    - expect: Login does not navigate to the success page.

#### 1.7. LP-07: Empty username with valid password shows username error

**File:** `tests/leaftaps-login-empty-username.spec.ts`

**Steps:**
  1. Leave Username empty and enter Password=crmsfa.
    - expect: Password is accepted in the Password field.
  2. Click Login.
    - expect: Text "username was empty reenter" is visible.
    - expect: Text "The Following Errors Occurred:" is visible.
    - expect: Login does not navigate to the success page.

#### 1.8. LP-08: Empty password with valid username shows password error

**File:** `tests/leaftaps-login-empty-password.spec.ts`

**Steps:**
  1. Enter Username=demosalesmanager and leave Password empty.
    - expect: Username is present in the Username field.
    - expect: Password field remains empty.
  2. Click Login.
    - expect: Text "password was empty reenter" is visible.
    - expect: Text "The Following Errors Occurred:" is visible.
    - expect: Login does not navigate to the success page.

#### 1.9. LP-09: Successful login navigates to expected landing page

**File:** `tests/leaftaps-login-landing.spec.ts`

**Steps:**
  1. Enter valid demo credentials: demosalesmanager and crmsfa.
    - expect: Credentials are submitted successfully.
  2. Observe the resulting page.
    - expect: The URL uses https://leaftaps.com/opentaps/control/login;jsessionid=<session-id> immediately after login.
    - expect: Heading "Welcome Demo Sales Manager" is visible.
    - expect: CRM/SFA link and Logout button are visible.

#### 1.10. LP-10: Unsuccessful attempts show appropriate stable error text

**File:** `tests/leaftaps-login-error-state.spec.ts`

**Steps:**
  1. Run invalid username, invalid password, and empty-field cases independently.
    - expect: Invalid username displays "following error occurred during login: User not found."
    - expect: Invalid password displays "following error occurred during login: Password incorrect."
    - expect: Empty username displays "username was empty reenter".
    - expect: Empty password displays "password was empty reenter".
    - expect: Errors are visible without hiding the login controls.
    - expect: No successful landing state is reached.

#### 1.11. LP-11: Password field masks entered text

**File:** `tests/leaftaps-login-password-mask.spec.ts`

**Steps:**
  1. Inspect the Password field.
    - expect: Password textbox is exposed with role textbox and name Password.
    - expect: Password input type is password.
    - expect: Entered password characters are visually masked.
    - expect: No plain-text password is displayed on the page.

#### 1.12. LP-12: Login form submits with Enter key

**File:** `tests/leaftaps-login-enter.spec.ts`

**Steps:**
  1. Enter Username=demosalesmanager and Password=wrong_password.
    - expect: Both values are visible or masked according to their field rules.
  2. Focus the Password field and press Enter.
    - expect: The form submits.
    - expect: Application returns to the login page.
    - expect: Text "following error occurred during login: Password incorrect." is visible.
    - expect: The entered credentials are not navigated to any success page.

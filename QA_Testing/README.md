# QA Testing Portfolio - ClinicApp

This directory contains the Quality Assurance (QA) artifacts for the ClinicApp project, including manual test cases, bug reports, API testing (Postman), and automated UI testing (Playwright).

## 1. Test Cases

Test ID  | Feature | Test Scenario            | Steps to Reproduce                                                 | Expected Result                               | Status |

TC-001   | Auth |     Admin Login             | 1. Send POST request to `/api-token-auth/` with valid credentials. | Return 200 OK and an Auth Token.               | PASS |
TC-002   | Auth |     Unauthorized Access     | 1. Send GET request to `/api/appointments/` without Token.         | Return 401 Unauthorized.                       | PASS |
TC-003   | Booking|   Prevent Double Booking  | 1. Patient A books Slot 1. <br> 2. Patient B tries to book Slot 1. | Patient B receives 400 Bad Request.            | PASS |
TC-004   | Admin |    Add Doctor              | 1. Admin sends POST to `/api/admin/create-doctor/`.                | Return 201 Created. Doctor appears in list.    | PASS |
TC-005   | Doctor|    View Own Appointments   | 1. Login as Doctor A. <br> 2. GET `/api/appointments/`.            | Only Doctor A's appointments are returned.     | PASS |

## 2. Bug Reports

**Bug ID: BUG-001**
*   **Title:** SPA 404 Error on Page Refresh
*   **Environment:** Production (Render Static Site)
*   **Severity:** High
*   **Steps to Reproduce:** 
    1. Go to `/admin-dashboard`.
    2. Refresh the browser.
*   **Expected Result:** Page should reload correctly.
*   **Actual Result:** 404 Not Found.
*   **Fix Implemented:** Added Rewrite Rules in Render to redirect all requests to `index.html`.

**Bug ID: BUG-002**
*   **Title:** Admin sees ghost available slots after a patient cancels.
*   **Environment:** Local Development
*   **Severity:** Medium
*   **Steps to Reproduce:**
    1. Patient books a slot.
    2. Admin views the slot table (shows 'Booked').
    3. Patient cancels.
    4. Admin does not refresh; slot still shows 'Booked'.
*   **Expected Result:** Slot should become available immediately.
*   **Fix Implemented:** Added a 2-second polling mechanism using `setInterval` in React.

## API Testing (Postman)

I used Postman to automate API regression testing. I organized collections by feature and used JavaScript assertions (`pm.test`) to verify status codes and response data.

!See [Postman Screenshot]

## Playwright UI Automation

I used **Playwright** to automate the frontend UI testing. The script simulates a real user opening the browser, navigating to the login page, entering credentials, and clicking the login button.

**Test Scenario: Patient Login**
- **Script:** `playwright_tests/login.spec.js`
- **Command to run:** `npx playwright test --headed`
- **Result:** PASS (1 passed in 2.3s)

```javascript
// login.spec.js
const { test, expect } = require('@playwright/test');

test('Patient can login successfully', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.locator('input[type="text"]').fill('patient1');
  await page.locator('input[type="password"]').fill('Clinic@2026');
  await page.locator('button[type="submit"]').click();
  
  await expect(page).toHaveURL('http://localhost:3000/');
  await expect(page.locator('text=My Appointments')).toBeVisible();
});
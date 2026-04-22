import { test, expect } from "@playwright/test";

test("Fill DemoQA Practice Form", async ({ page }) => {
  await page.goto("https://demoqa.com/automation-practice-form");

  // 1. Fill basic details
  await page.fill("#firstName", "Dhananjai");
  await page.fill("#lastName", "Saini");
  await page.fill("#userEmail", "dhananjai@test.com");

  // 2. Select Gender
  await page.locator('label[for="gender-radio-1"]').click(); // Male

  // 3. Mobile number
  await page.fill("#userNumber", "9876543210");

  // 4. Date of Birth
  await page.click("#dateOfBirthInput");
  await page.selectOption(".react-datepicker__month-select", "0"); // Jan
  await page.selectOption(".react-datepicker__year-select", "2000");
  await page.click(".react-datepicker__day--015"); // 15th
  await page.keyboard.press("Escape"); // Close date picker
  await page.click("body", { force: true }); // Click outside modal to ensure it closes
  await page.waitForTimeout(800); // Extra wait for modal animations

  // 5. Subjects
  await page.fill("#subjectsInput", "Maths");
//   await page.keyboard.press("Enter");

  // 6. Hobbies
  await page.locator('label[for="hobbies-checkbox-1"]').click({ force: true }); // Sports - force through modal

  // 8. Address
  await page.fill("#currentAddress", "Noida, India");

  // 9. State and City
  await page.click("#state");
  await page.waitForTimeout(300); // Wait for dropdown to appear
  await page.locator("text=NCR").click();
  await page.waitForTimeout(300); // Brief pause

  await page.click("#city");
  await page.waitForTimeout(300); // Wait for dropdown to appear
  await page.locator("text=Delhi").click();
  await page.waitForTimeout(300); // Brief pause

  // 10. Submit
  await page.click("#submit");

  // 🔹 Assertions
  await expect(page.locator(".modal-title")).toHaveText(
    "Thanks for submitting the form",
  );
});

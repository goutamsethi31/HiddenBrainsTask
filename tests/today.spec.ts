/* Practical Test - Steps for Automation Scripting -

IMP: Candidate need to write executable code using VS and Playwright.

1- Go to website in browser https://practicesoftwaretesting.com/

2- Perform Sort on Price High to low

3- Increase Price Range to 200

4- In Category select Hand tools-> Hammer, Wrench, Screwdriver

5- Click on item "Claw Hammer with Fiberglass Handle" 

6- The Product Details Page opens

7- Verify the header is "Claw Hammer with Fiberglass Handle"

8- Verify price is $20.14

9- Change the Quantity to 5

10- Press Add to cart 

11- Goto to Cart  by clicking on the Shop Cart Icon

12- Verify the Product name, quantity , Price, and Total should be correct */

import { test, expect } from "@playwright/test";

test("E2E: Add Claw Hammer with Fiberglass Handle to cart", async ({
  page,
}) => {
  // 1. Go to website
  await page.goto("https://practicesoftwaretesting.com/");
  // 2. Perform Sort on Price High to low
  await page
    .getByRole("combobox", { name: "Sort" })
    .selectOption({ label: "Price (High - Low)" });

  // 3. Increase Price Range to 200 (slider from 0–200)
  const slider = page.getByRole("slider", { name: "ngx-slider-max" });
  const bb = await slider.boundingBox();
  await page.mouse.move(bb!.x + bb!.width / 2, bb!.y + bb!.height / 2);
  await page.mouse.down();
  await page.mouse.move(bb!.x + 200, bb!.y + bb!.height / 2);
  await page.mouse.up();

  // 4. Select Category: Hand Tools -> Hammer, Wrench, Screwdriver
  await page.getByLabel("Hammer").check();
  await page.getByLabel("Wrench").check();
  await page.getByLabel("Screwdriver").check();

  // 5. Click on item
  await page.getByText("Claw Hammer with Fiberglass Handle").click();

  // 6 & 7. Verify Product Header
  const header = page.getByRole("heading", {
    name: "Claw Hammer with Fiberglass Handle",
  });
  await expect(header).toBeVisible();

  // 8. Verify Price
  const price = page.getByText("$20.14");
  await expect(price).toBeVisible();

  // 9. Change Quantity to 5
  const quantityInput = page.getByRole("spinbutton");
  await quantityInput.fill("5");

  // 10. Add to Cart
  await page.getByRole("button", { name: /add to cart/i }).click();

  // 11. Go to Cart
  await page.getByRole("link", { name: /cart/i }).click();

  //12- Verify the Product name, quantity , Price, and Total should be correct

  const row = page.getByRole("row", {
    name: /Claw Hammer with Fiberglass Handle/i,
  });

  await expect(row.getByRole("cell").first()).toHaveText(
    "Claw Hammer with Fiberglass Handle",
  );

  await expect(row.getByRole("spinbutton")).toHaveValue("5");
  await expect(row.getByText("$20.14")).toBeVisible();
  await expect(row.getByText("$100.70")).toBeVisible();

  await page.waitForTimeout(4000); // Waiting for to see effect
});

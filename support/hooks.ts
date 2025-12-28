import { Before, After, BeforeAll, AfterAll } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

BeforeAll(async function () {
  // Global setup if needed
});

AfterAll(async function () {
  // Global teardown if needed
});

Before(async function (this: CustomWorld) {
  await this.init();
});

After(async function (this: CustomWorld) {
  await this.destroy();
});


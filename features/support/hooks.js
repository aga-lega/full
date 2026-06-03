import { After } from "@cucumber/cucumber";

After(async function () {
  this.repository?.close?.();
});

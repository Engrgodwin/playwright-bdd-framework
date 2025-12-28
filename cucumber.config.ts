import { defineConfig } from "@cucumber/cucumber";

export default defineConfig({
  require: [
    "./step-definitions/**/*.ts",
    "./support/**/*.ts"
  ],
  requireModule: ["ts-node/register"],
  paths: ["./features/**/*.feature"],
  format: ["progress", "summary"],
  timeout: 60000,
  publishQuiet: true
});

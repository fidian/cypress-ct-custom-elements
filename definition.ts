/// <reference types="cypress" preserve="true" />
import { defineComponentFramework } from "cypress";

/**
 * The definition.
 */
export default defineComponentFramework({
  /**
   * This should match the `npm` package name.
   * The convention required to ensure your Definition is processed
   * by Cypress is `cypress-ct-*` for global packages, or
   * `@org/cypress-ct-*` for organization level packages.
   */
  type: "cypress-ct-custom-elements",

  /**
   * The label that shows up when configuring Component Testing
   * for the first time.
   */
  name: "Custom Elements (Web Components)",

  /**
   * Supported bundlers. Can be "webpack" and/or "vite".
   */
  supportedBundlers: ["vite", "webpack"],

  /**
   * Used by Cypress to automatically detect the correct Framework Definition
   * based on the user's project.
   * Custom elements do not need a library, so there is nothing to look for.
   * Installing this package is enough.
   */
  detectors: [],

  /**
   * Additional packages the user must install.
   */
  dependencies: () => [],
});

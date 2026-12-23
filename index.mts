/// <reference types="cypress" preserve="true" />
import { getContainerEl, setupHooks } from "@cypress/mount-utils";

let root: HTMLElement | null = null;

export interface MountingOptions {
  log?: boolean;
}

export function mount(
  html: string,
  options: MountingOptions = {}
): Cypress.Chainable<undefined> {
  root = getContainerEl();
  root.innerHTML = html;

  return cy.wait(0, { log: false }).then(() => {
    if (options.log !== false) {
      Cypress.log({
        name: "mount",
        message: "Mounted component",
      });
    }
  });
}

setupHooks(() => {
  if (root) {
    root.innerHTML = "";
    root = null;
  }
});

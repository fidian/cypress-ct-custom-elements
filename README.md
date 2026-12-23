cypress-ct-custom-elements
==========================

A Cypress framework definition for component testing of custom elements (web components). It puts your HTML into the page and does nothing else, so it works with any library that makes custom elements.

    npm install --save-dev cypress cypress-ct-custom-elements vite

Set the framework in your Cypress configuration. Cypress only has types for its own frameworks, which is why the cast is needed in TypeScript.

```ts
// cypress.config.ts
import { defineConfig } from 'cypress';

export default defineConfig({
    component: {
        devServer: {
            bundler: 'vite',
            framework: 'cypress-ct-custom-elements' as 'vue'
        },
        // Lets commands find elements in shadow roots
        includeShadowDom: true
    }
});
```

Cypress requires a Vite configuration file, even when there is nothing to configure.

```ts
// vite.config.mjs
export default {};
```

Add the `cy.mount()` command.

```ts
// cypress/support/component.ts
import { mount } from 'cypress-ct-custom-elements';

declare global {
    namespace Cypress {
        interface Chainable {
            mount: typeof mount;
        }
    }
}

Cypress.Commands.add('mount', mount);
```

Cypress also needs a page for the component. It creates this one when you set up component testing with `npx cypress open`.

```html
<!-- cypress/support/component-index.html -->
<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>Components App</title>
    </head>
    <body>
        <div data-cy-root></div>
    </body>
</html>
```

Write a test.

```ts
// cypress/component/hello-world.cy.ts
class HelloWorld extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' }).innerHTML =
            `<p>Hello, ${this.getAttribute('name')}!</p>`;
    }
}

customElements.define('hello-world', HelloWorld);

describe('hello-world', () => {
    it('greets', () => {
        cy.mount('<hello-world name="Cypress"></hello-world>');
        cy.get('hello-world').find('p').should('have.text', 'Hello, Cypress!');
    });

    it('starts with an empty page', () => {
        cy.get('hello-world').should('not.exist');
    });
});
```

Run it with `npx cypress run --component`.

`mount(html, options)` replaces what was mounted before. Use `{ log: false }` to keep it out of the command log. The page is emptied before each test. Webpack can be used instead of Vite by changing `bundler`.

See [the Cypress documentation](https://docs.cypress.io/app/component-testing/component-framework-configuration) to learn more about component testing and about writing a framework definition for your favorite library.


Development
-----------

`npm test` packs this package, installs it in a temporary project made from the examples above, checks the types and runs Cypress.


License
-------

[MIT](LICENSE)

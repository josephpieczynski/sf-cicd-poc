import { LightningElement, api } from "lwc";

export default class HelloWorld extends LightningElement {
  // Default greeting shown when no value is passed in.
  @api greeting = "World";

  // Trimmed greeting, falling back to "World" when the value is blank.
  get normalizedGreeting() {
    const trimmed = (this.greeting ?? "").trim();
    return trimmed.length > 0 ? trimmed : "World";
  }
}

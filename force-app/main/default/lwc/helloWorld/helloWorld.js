import { LightningElement, api } from "lwc";

export default class HelloWorld extends LightningElement {
  // Default greeting shown when no value is passed in.
  @api greeting = "World";
}

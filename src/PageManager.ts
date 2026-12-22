import { Page } from "@playwright/test";
import { Navigation } from "./Navigation/Navigation";
import { MultiSelectPage } from "./pages/MultiSelectPage";
import { ShadowDomPage } from "./pages/ShadowDomPage";

export class PageManager {
  readonly page: Page;
  private navigation?: Navigation;
  private _multiselect?: MultiSelectPage;
  private _shadowDom?: ShadowDomPage;

  constructor(page: Page) {
    this.page = page;
  }

  navigate() {
    return (this.navigation ??= new Navigation(this.page));
  }

  get multiselect() {
    return (this._multiselect ??= new MultiSelectPage(this.page));
  }

  get shadowDom() {
    return (this._shadowDom ??= new ShadowDomPage(this.page));
  }
}

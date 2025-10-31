import { AbstractComponent } from "../framework/view/abstract-component.js";

function createHeaderTemplate() {
    return `<header class="header"><h1>Учет расходов</h1></header>`;
}

export default class HeaderComponent extends AbstractComponent {
    get template() {
        return createHeaderTemplate();
    }
}

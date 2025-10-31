import { AbstractComponent } from "../framework/view/abstract-component.js";

function createEmptyListTemplate() {
    return `<li class="empty">Нет расходов</li>`;
}

export default class EmptyListComponent extends AbstractComponent {
    get template() {
        return createEmptyListTemplate();
    }
}

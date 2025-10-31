import { AbstractComponent } from "../framework/view/abstract-component.js";

function createCostListTemplate() {
    return `
    <div class="expense-list">
      <h2>Список расходов</h2>
      <ul class="expense-list"></ul>
    </div>
  `;
}

export default class CostListComponent extends AbstractComponent {
    get template() {
        return createCostListTemplate();
    }
}

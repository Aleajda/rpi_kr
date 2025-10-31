import { AbstractComponent } from "../framework/view/abstract-component.js";

function createFilterTemplate() {
    return `
    <div class="expense-filter">
      <label for="category-filter">Фильтр по категориям:</label>
      <select id="category-filter">
        <option value="all">Все</option>
        <option value="Food">Еда</option>
        <option value="Transport">Транспорт</option>
        <option value="Entertainment">Развлечения</option>
        <option value="Other">Другое</option>
      </select>

      <label><input type="checkbox" id="max-amount-filter" /> Показывать расходы более 5000</label>
    </div>
  `;
}

export default class FilterComponent extends AbstractComponent {
    #onChange = null;

    constructor({ onChange }) {
        super();
        this.#onChange = onChange;
        this.element.addEventListener("change", this.#changeHandler);
    }

    #changeHandler = () => {
        const category = this.element.querySelector("#category-filter").value;
        const expensiveOnly =
            this.element.querySelector("#max-amount-filter").checked;
        this.#onChange({ category, expensiveOnly });
    };

    get template() {
        return createFilterTemplate();
    }
}

import { AbstractComponent } from "../framework/view/abstract-component.js";

function createAddCostTemplate() {
    return `
  <div class="expense-form">
    <h2>Добавить расходы</h2>
    <form id="expense-form">
      <label for="expense-name">Наименование расхода:</label>
      <input type="text" id="expense-name" placeholder="Например, еда" required />
      <label for="expense-amount">Стоимость:</label>
      <input type="number" id="expense-amount" placeholder="Amount" required />
      <fieldset>
        <legend>Категория:</legend>
        <label><input type="radio" name="expense-category" value="Food" required /> Еда</label>
        <label><input type="radio" name="expense-category" value="Transport" required /> Транспорт</label>
        <label><input type="radio" name="expense-category" value="Entertainment" required /> Развлечения</label>
        <label><input type="radio" name="expense-category" value="Other" required /> Другое</label>
      </fieldset>
      <button type="submit">Добавить расходы</button>
    </form>
  </div>`;
}

export default class AddCostComponent extends AbstractComponent {
    #onSubmit = null;

    constructor({ onSubmit }) {
        super();
        this.#onSubmit = onSubmit;
        this.element
            .querySelector("form")
            .addEventListener("submit", this.#submitHandler);
    }

    #submitHandler = (evt) => {
        evt.preventDefault();
        const name = this.element.querySelector("#expense-name").value.trim();
        const amount = Number(
            this.element.querySelector("#expense-amount").value
        );
        const category = this.element.querySelector(
            'input[name="expense-category"]:checked'
        )?.value;

        if (!name || !amount || !category) return;

        this.#onSubmit({ name, amount, category });
        evt.target.reset();
    };

    get template() {
        return createAddCostTemplate();
    }
}

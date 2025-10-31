import { AbstractComponent } from "../framework/view/abstract-component.js";

function createEditCostTemplate(cost) {
    return `
    <li class="cost-item-edit">
      <input class="edit-name" type="text" value="${cost.name}" />
      <input class="edit-amount" type="number" value="${cost.amount}" />
      <select class="edit-category">
        <option value="Food" ${
            cost.category === "Food" ? "selected" : ""
        }>Еда</option>
        <option value="Transport" ${
            cost.category === "Transport" ? "selected" : ""
        }>Транспорт</option>
        <option value="Entertainment" ${
            cost.category === "Entertainment" ? "selected" : ""
        }>Развлечения</option>
        <option value="Other" ${
            cost.category === "Other" ? "selected" : ""
        }>Другое</option>
      </select>
      <button class="save-btn">Сохранить</button>
      <button class="cancel-btn">Отмена</button>
    </li>
  `;
}

export default class EditCostComponent extends AbstractComponent {
    #cost = null;
    #onSave = null;
    #onCancel = null;

    constructor({ cost, onSave, onCancel }) {
        super();
        this.#cost = cost;
        this.#onSave = onSave;
        this.#onCancel = onCancel;
        this.element
            .querySelector(".save-btn")
            .addEventListener("click", this.#saveHandler);
        this.element
            .querySelector(".cancel-btn")
            .addEventListener("click", this.#cancelHandler);
    }

    #saveHandler = (evt) => {
        evt.preventDefault();
        const updated = {
            id: this.#cost.id,
            name: this.element.querySelector(".edit-name").value.trim(),
            amount: Number(this.element.querySelector(".edit-amount").value),
            category: this.element.querySelector(".edit-category").value,
        };
        this.#onSave(updated);
    };

    #cancelHandler = (evt) => {
        evt.preventDefault();
        this.#onCancel();
    };

    get template() {
        return createEditCostTemplate(this.#cost);
    }
}

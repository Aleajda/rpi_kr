import { AbstractComponent } from "../framework/view/abstract-component.js";

function createCostItemTemplate(cost) {
    return `
    <li class="cost-item">
      ${cost.name} — ${cost.amount} ₽ (${cost.category})
      <div>
        <button class="edit-btn">Редактировать</button>
        <button class="delete-btn">Удалить</button>
      <div>
    </li>
  `;
}

export default class CostItemComponent extends AbstractComponent {
    #cost = null;
    #onDelete = null;
    #onEdit = null;

    constructor({ cost, onDelete, onEdit }) {
        super();
        this.#cost = cost;
        this.#onDelete = onDelete;
        this.#onEdit = onEdit;

        this.element
            .querySelector(".delete-btn")
            .addEventListener("click", this.#deleteHandler);
        this.element
            .querySelector(".edit-btn")
            .addEventListener("click", this.#editHandler);
    }

    #deleteHandler = (evt) => {
        evt.preventDefault();
        this.#onDelete(this.#cost.id);
    };

    #editHandler = (evt) => {
        evt.preventDefault();
        this.#onEdit(this.#cost);
    };

    get template() {
        return createCostItemTemplate(this.#cost);
    }
}

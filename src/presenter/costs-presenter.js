import { render } from "../framework/view/render.js";
import CostListComponent from "../view/cost-list-component.js";
import CostItemComponent from "../view/cost-item-component.js";
import EmptyListComponent from "../view/empty-list-component.js";
import EditCostComponent from "../view/edit-cost-component.js";

export default class CostsPresenter {
    #container = null;
    #model = null;
    costListComponent = new CostListComponent();

    constructor({ container, model }) {
        this.#container = container;
        this.#model = model;
        this.#model.addObserver(this.#handleModelChange.bind(this));
    }

    init() {
        render(this.costListComponent, this.#container);
        this.#renderList();
    }

    createCost(costData) {
        this.#model.addCost(costData);
    }

    setFilter(filter) {
        this.#model.setFilter(filter);
    }

    #renderCost(cost, container) {
        const item = new CostItemComponent({
            cost,
            onDelete: this.#handleDelete.bind(this),
            onEdit: this.#handleEdit.bind(this),
        });
        render(item, container);
    }

    #renderList() {
        const costs = this.#model.items;
        const list = this.costListComponent.element.querySelector("ul");
        list.innerHTML = "";

        if (costs.length === 0) {
            render(new EmptyListComponent(), list);
            return;
        }

        costs.forEach((c) => this.#renderCost(c, list));
    }

    #handleDelete(id) {
        this.#model.removeCost(id);
    }

    #handleEdit(cost) {
        const list = this.costListComponent.element.querySelector("ul");
        list.innerHTML = "";

        const editComponent = new EditCostComponent({
            cost,
            onSave: (updated) => this.#model.updateCost(updated),
            onCancel: () => this.#renderList(),
        });

        render(editComponent, list);
    }

    #handleModelChange() {
        this.#renderList();
    }
}

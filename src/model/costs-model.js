import { costs } from "../framework/mock/costs.js";

export default class CostsModel {
    #costs = [...costs];
    #observers = [];

    #filter = {
        category: "all",
        expensiveOnly: false,
    };

    get items() {
        let filtered = [...this.#costs];
        if (this.#filter.category !== "all") {
            filtered = filtered.filter(
                (c) => c.category === this.#filter.category
            );
        }
        if (this.#filter.expensiveOnly) {
            filtered = filtered.filter((c) => c.amount > 5000);
        }
        return filtered;
    }

    addObserver(observer) {
        this.#observers.push(observer);
    }

    #notify() {
        this.#observers.forEach((cb) => cb());
    }

    addCost(cost) {
        this.#costs.push({
            id: crypto.randomUUID(),
            ...cost,
        });
        this.#notify();
    }

    removeCost(id) {
        this.#costs = this.#costs.filter((c) => c.id !== id);
        this.#notify();
    }

    updateCost(updated) {
        this.#costs = this.#costs.map((c) =>
            c.id === updated.id ? updated : c
        );
        this.#notify();
    }

    setFilter({ category, expensiveOnly }) {
        this.#filter = { category, expensiveOnly };
        this.#notify();
    }
}

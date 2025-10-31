import HeaderComponent from './view/header-component.js';
import AddCostComponent from './view/add-cost-component.js';
import CostsPresenter from './presenter/costs-presenter.js';
import CostsModel from './model/costs-model.js';
import { render, RenderPosition } from './framework/view/render.js';
import ContainerComponent from './view/container-component.js';
import FilterComponent from './view/filter-component.js';

const bodyContainer = document.querySelector('.body');
const container = new ContainerComponent();

render(container, bodyContainer);

const costsModel = new CostsModel();
const costsPresenter = new CostsPresenter({ container: container.element, model: costsModel });

function handleNewCostSubmit(costData) {
  costsPresenter.createCost(costData);
}

function handleFilterChange(filter) {
  costsPresenter.setFilter(filter);
}


render(new HeaderComponent(), container.element);
render(new AddCostComponent({ onSubmit: handleNewCostSubmit }), container.element);
render(new FilterComponent({ onChange: handleFilterChange }), container.element);

costsPresenter.init();

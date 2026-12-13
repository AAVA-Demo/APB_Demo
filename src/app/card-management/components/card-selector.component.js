(function() {
'use strict';
angular.module('creditCardApp.cardManagement').component('cardSelector', {bindings: {cards: '<', onSelect: '&', selectedCard: '<'}, template: '<div class="card-selector"><div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in $ctrl.cards"><div class="card-selector-item panel" ng-class="{"panel-primary": $ctrl.selectedCard && $ctrl.selectedCard.cardId === card.cardId, "panel-default": !$ctrl.selectedCard || $ctrl.selectedCard.cardId !== card.cardId}" ng-click="$ctrl.handleSelect(card)"><div class="panel-body"><h4>{{card.cardType}} {{card.cardNetwork}}</h4><p>{{card.cardNumber}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p></div></div></div></div></div>', controller: ['$filter', CardSelectorController]});
function CardSelectorController($filter) {
var ctrl = this;
ctrl.handleSelect = handleSelect;
function handleSelect(card) {
ctrl.onSelect({card: card});
}
}
})();
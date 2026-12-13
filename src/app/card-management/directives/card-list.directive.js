(function() {
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardList', cardList);
cardList.$inject = ['$filter'];
function cardList($filter) {
return {
restrict: 'E',
scope: {cards: '=', onSelect: '&'},
template: '<div class="card-list"><div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card)"><p><strong>{{card.cardType}}</strong></p><p>{{card.cardNumber}}</p><p>Limit: {{card.creditLimit | currency}}</p></div></div>',
link: function(scope, element, attrs) {
scope.selectCard = function(card) {
scope.onSelect({card: card});
};
}
};
}
})();
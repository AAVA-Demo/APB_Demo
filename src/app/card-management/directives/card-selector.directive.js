(function() {
'use strict';
angular.module('creditCard.management').directive('cardSelector', [function() {
return {
restrict: 'E',
scope: {
cards: '=',
onSelect: '&'
},
template: '<div class="card-selector"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card.cardId)"><div class="card-type">{{card.cardType}} - {{card.issuer}}</div><div class="card-number">****{{card.lastFourDigits}}</div><div>Expires: {{card.expiryDate}}</div></div></div>',
link: function(scope, element, attrs) {
scope.selectCard = function(cardId) {
scope.onSelect({cardId: cardId});
};
}
};
}]);
})();
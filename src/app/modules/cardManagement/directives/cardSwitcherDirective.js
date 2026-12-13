(function() {
'use strict';
angular.module('cardManagementModule')
.directive('cardSwitcher', ['CardManagementService', function(CardManagementService) {
return {
restrict: 'E',
scope: {
cards: '=',
selectedCard: '=',
onCardSelect: '&'
},
template: '<div class="card-switcher">' +
'<div class="btn-group btn-group-justified" role="group">' +
'<div class="btn-group" role="group" ng-repeat="card in cards track by card.cardId">' +
'<button type="button" class="btn" ng-class="{\"btn-primary\": selectedCard.cardId === card.cardId, \"btn-default\": selectedCard.cardId !== card.cardId}" ng-click="selectCard(card)">' +
'{{ card.cardType }} - {{ card.cardNumber }}' +
'</button>' +
'</div>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
scope.selectCard = function(card) {
scope.selectedCard = card;
scope.onCardSelect({ card: card });
};
}
};
}]);
})();
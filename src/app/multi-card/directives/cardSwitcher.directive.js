(function() {
'use strict';
angular.module('multiCardModule').directive('cardSwitcher', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
cards: '=',
onSelect: '&'
},
template: '<div class="card-switcher">' +
'<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card.cardId)">' +
'<div class="card-number">{{card.cardNumber}}</div>' +
'<div class="card-type">{{card.cardType}}</div>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
scope.selectCard = function(cardId) {
$timeout(function() {
scope.onSelect({cardId: cardId});
}, 100);
};
}
};
}]);
})();
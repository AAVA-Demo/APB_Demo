(function() {
'use strict';
angular.module('creditCardApp')
.directive('cardSelector', [function() {
return {
restrict: 'E',
scope: {
cards: '=',
selectedCard: '=',
onSelect: '&'
},
templateUrl: 'src/app/components/cardSelector/cardSelector.html',
link: function(scope) {
scope.selectCard = function(cardId) {
scope.onSelect({ cardId: cardId });
};
scope.isSelected = function(card) {
return scope.selectedCard && scope.selectedCard.cardId === card.cardId;
};
}
};
}]);
})();
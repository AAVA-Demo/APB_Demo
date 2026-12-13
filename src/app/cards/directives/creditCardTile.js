(function() {
'use strict';
angular.module('creditCardApp.cards').directive('creditCardTile', function() {
return {
restrict: 'E',
scope: {
card: '=',
onSelect: '&'
},
templateUrl: 'src/app/cards/views/cardTile.html',
link: function(scope) {
scope.selectCard = function() {
scope.onSelect({cardId: scope.card.cardId});
};
}
};
});
})();
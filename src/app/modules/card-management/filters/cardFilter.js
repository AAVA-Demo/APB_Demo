(function() {
'use strict';
angular.module('cardManagement')
.filter('cardFilter', [function() {
return function(cards, searchText) {
if (!searchText) {
return cards;
}
var filtered = [];
var lowerSearch = searchText.toLowerCase();
cards.forEach(function(card) {
if ((card.cardNumber && card.cardNumber.toLowerCase().indexOf(lowerSearch) !== -1) ||
(card.cardHolderName && card.cardHolderName.toLowerCase().indexOf(lowerSearch) !== -1) ||
(card.cardType && card.cardType.toLowerCase().indexOf(lowerSearch) !== -1) ||
(card.status && card.status.toLowerCase().indexOf(lowerSearch) !== -1)) {
filtered.push(card);
}
});
return filtered;
};
}]);
})();
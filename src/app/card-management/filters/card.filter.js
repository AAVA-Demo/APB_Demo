(function() {
'use strict';
angular.module('creditCardApp.cardManagement').filter('cardFilter', [cardFilter]);
function cardFilter() {
return function(cards, criteria) {
if (!criteria || (!criteria.cardType && !criteria.status)) return cards;
return cards.filter(function(card) {
var matchType = !criteria.cardType || card.cardType === criteria.cardType;
var matchStatus = !criteria.status || card.status === criteria.status;
return matchType && matchStatus;
});
};
}
})();
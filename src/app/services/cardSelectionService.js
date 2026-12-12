angular.module('creditCardApp').service('cardSelectionService', ['$rootScope', '$cacheFactory', function($rootScope, $cacheFactory) {
var self = this;
var cache = $cacheFactory('cardCache');
var selectedCardId = null;
self.cacheCards = function(cards) {
angular.forEach(cards, function(card) {
cache.put(card.cardId, card);
});
};
self.setSelectedCard = function(cardId) {
selectedCardId = cardId;
var card = cache.get(cardId);
$rootScope.$broadcast('cardSelected', card);
return card;
};
self.getSelectedCard = function() {
if (selectedCardId) {
return cache.get(selectedCardId);
}
return null;
};
self.getSelectedCardId = function() {
return selectedCardId;
};
}]);
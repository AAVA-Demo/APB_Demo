(function() {
'use strict';
angular.module('creditCardApp.cardManagement').service('CardDataService', CardDataService);
CardDataService.$inject = ['$q', 'MockDataService'];
function CardDataService($q, MockDataService) {
var vm = this;
vm.getCardDetails = getCardDetails;
function getCardDetails(cardIds) {
var deferred = $q.defer();
var allCards = MockDataService.getCards();
var filteredCards = allCards.filter(function(card) {
return cardIds.indexOf(card.cardId) !== -1;
});
deferred.resolve(filteredCards);
return deferred.promise;
}
}
})();
(function() {
'use strict';
angular.module('ccManagementModule').service('CardService', ['ApiService', '$q', '$cacheFactory', function(ApiService, $q, $cacheFactory) {
const cache = $cacheFactory('cardCache');
const CACHE_KEY = 'allCards';
const CACHE_DURATION = 300000;
this.getAllCards = function() {
const cachedData = cache.get(CACHE_KEY);
if (cachedData && (Date.now() - cachedData.timestamp < CACHE_DURATION)) {
return $q.resolve(cachedData.cards);
}
return ApiService.get('/cards').then(function(data) {
const cards = data.map(function(card) {
return {
cardId: card.cardId,
cardNumber: card.cardNumber,
cardType: card.cardType,
cardHolderName: card.cardHolderName,
expiryDate: card.expiryDate,
creditLimit: card.creditLimit || 0,
availableCredit: card.availableCredit || 0,
outstandingBalance: card.outstandingBalance || 0,
status: card.status || 'Active',
issueDate: card.issueDate ? new Date(card.issueDate) : null,
lastUsedDate: card.lastUsedDate ? new Date(card.lastUsedDate) : null
};
});
cache.put(CACHE_KEY, {cards: cards, timestamp: Date.now()});
return cards;
}).catch(function(error) {
console.error('Error fetching cards:', error);
return $q.reject(error);
});
};
this.getCardById = function(cardId) {
return ApiService.get('/cards/' + cardId).then(function(card) {
return {
cardId: card.cardId,
cardNumber: card.cardNumber,
cardType: card.cardType,
cardHolderName: card.cardHolderName,
expiryDate: card.expiryDate,
creditLimit: card.creditLimit || 0,
availableCredit: card.availableCredit || 0,
outstandingBalance: card.outstandingBalance || 0,
status: card.status || 'Active',
issueDate: card.issueDate ? new Date(card.issueDate) : null,
lastUsedDate: card.lastUsedDate ? new Date(card.lastUsedDate) : null
};
}).catch(function(error) {
console.error('Error fetching card details:', error);
return $q.reject(error);
});
};
}]);
})();
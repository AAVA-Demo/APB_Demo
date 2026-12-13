(function() {
'use strict';
angular.module('cardManagementModule')
.service('CardManagementService', ['CreditCardDataFactory', 'TransactionServiceFactory', '$q', '$cacheFactory', function(CreditCardDataFactory, TransactionServiceFactory, $q, $cacheFactory) {
var cache = $cacheFactory('cardManagementCache');
var CACHE_KEY_PREFIX = 'card_';
var CACHE_TTL = 300000;
this.getAllCards = function() {
var cacheKey = 'allCards';
var cachedData = cache.get(cacheKey);
if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
return $q.resolve(cachedData.data);
}
return CreditCardDataFactory.query().$promise.then(function(cards) {
cache.put(cacheKey, { data: cards, timestamp: Date.now() });
return cards;
});
};
this.getCardDetails = function(cardId) {
var cacheKey = CACHE_KEY_PREFIX + cardId;
var cachedData = cache.get(cacheKey);
if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
return $q.resolve(cachedData.data);
}
return CreditCardDataFactory.get({ cardId: cardId }).$promise.then(function(card) {
cache.put(cacheKey, { data: card, timestamp: Date.now() });
return card;
});
};
this.compareCards = function(cardIds) {
var promises = cardIds.map(function(id) {
return this.getCardDetails(id);
}.bind(this));
return $q.all(promises).then(function(cards) {
var totalCreditLimit = 0;
var totalOutstanding = 0;
var totalMonthlySpend = 0;
var totalUtilization = 0;
cards.forEach(function(card) {
totalCreditLimit += card.creditLimit || 0;
totalOutstanding += card.outstandingBalance || 0;
totalMonthlySpend += card.monthlySpend || 0;
});
if (totalCreditLimit > 0) {
totalUtilization = (totalOutstanding / totalCreditLimit) * 100;
}
return {
cards: cards,
comparisonMetrics: {
totalCreditLimit: totalCreditLimit,
totalOutstanding: totalOutstanding,
totalMonthlySpend: totalMonthlySpend,
avgUtilization: totalUtilization
}
};
});
};
}]);
})();
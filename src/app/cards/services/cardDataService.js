(function() {
'use strict';
angular.module('creditCardApp.cards').service('cardDataService', ['$http', '$q', '$cacheFactory', 'creditCardApiService', function($http, $q, $cacheFactory, creditCardApiService) {
var cache = $cacheFactory('cardCache');
var CACHE_TTL = 300000;
this.getAllCards = function() {
var cachedData = cache.get('allCards');
if(cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
return $q.resolve(cachedData.data);
}
return creditCardApiService.fetchAllCards().then(function(cards) {
cache.put('allCards', {data: cards, timestamp: Date.now()});
return cards;
}, function(error) {
return $q.reject(error);
});
};
this.getCardById = function(cardId) {
var cacheKey = 'card_' + cardId;
var cachedData = cache.get(cacheKey);
if(cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
return $q.resolve(cachedData.data);
}
return this.getAllCards().then(function(cards) {
var card = cards.find(function(c) { return c.cardId === cardId; });
if(card) {
cache.put(cacheKey, {data: card, timestamp: Date.now()});
return card;
}
return creditCardApiService.fetchCardById(cardId).then(function(cardDetail) {
cache.put(cacheKey, {data: cardDetail, timestamp: Date.now()});
return cardDetail;
});
}, function(error) {
return $q.reject(error);
});
};
}]);
})();
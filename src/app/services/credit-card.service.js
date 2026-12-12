(function() {
'use strict';
angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', 'ApiConfig', function($http, $q, ApiConfig) {
var cache = null;
var cacheTime = null;
var CACHE_TTL = 300000;
this.getAllCards = function() {
if (cache && cacheTime && (Date.now() - cacheTime < CACHE_TTL)) {
return $q.resolve(cache);
}
return $http.get(ApiConfig.baseUrl + '/creditcards', {timeout: ApiConfig.timeout}).then(function(response) {
var cards = response.data.map(function(card) {
return {
cardId: card.cardId,
cardNumber: card.cardNumber,
cardType: card.cardType,
cardHolderName: card.cardHolderName,
creditLimit: card.creditLimit,
currentBalance: card.currentBalance,
outstandingAmount: card.outstandingAmount,
availableCredit: card.availableCredit,
monthlySpend: card.monthlySpend,
lastUpdated: new Date(card.lastUpdated)
};
});
cache = cards;
cacheTime = Date.now();
return cards;
}, function(error) {
console.error('Error fetching credit cards:', error);
return $q.reject(error);
});
};
this.clearCache = function() {
cache = null;
cacheTime = null;
};
}]);
})();
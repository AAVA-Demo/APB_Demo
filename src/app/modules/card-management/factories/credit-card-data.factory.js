(function() {
'use strict';
angular.module('creditCardApp.cardManagement').factory('CreditCardDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
const factory = {};
const cache = $cacheFactory('cardCache');
factory.getUserCards = function(userId) {
const deferred = $q.defer();
const cacheKey = 'cards_' + userId;
const cached = cache.get(cacheKey);
if (cached) {
deferred.resolve(cached);
return deferred.promise;
}
$http.get('/api/cards/' + userId).then(function(response) {
cache.put(cacheKey, response.data);
deferred.resolve(response.data);
}).catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
factory.getCardSpendAnalysis = function(cardId) {
const deferred = $q.defer();
$http.get('/api/cards/' + cardId + '/spend').then(function(response) {
deferred.resolve(response.data);
}).catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();
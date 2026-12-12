(function() {
'use strict';
angular.module('creditCardApp').service('CardService', ['$http', '$q', 'API_CONFIG', '$cacheFactory', function($http, $q, API_CONFIG, $cacheFactory) {
var self = this;
var cache = $cacheFactory('cardCache');
self.getAllCards = function() {
var cached = cache.get('allCards');
if (cached) return $q.resolve(cached);
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + '/cards', {headers: {'Authorization': 'Bearer ' + API_CONFIG.authToken}})
.then(function(response) {cache.put('allCards', response.data); deferred.resolve(response.data);}, function(error) {deferred.reject(error);});
return deferred.promise;
};
self.getCardDetails = function(cardId) {
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + '/cards/' + cardId, {headers: {'Authorization': 'Bearer ' + API_CONFIG.authToken}})
.then(function(response) {deferred.resolve(response.data);}, function(error) {deferred.reject(error);});
return deferred.promise;
};
}]);
})();
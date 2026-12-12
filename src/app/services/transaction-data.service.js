(function() {
'use strict';
angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', 'API_CONFIG', '$cacheFactory', function($http, $q, API_CONFIG, $cacheFactory) {
var self = this;
var cache = $cacheFactory('transactionCache');
self.getCategorizedTransactions = function(period) {
var cacheKey = 'transactions_' + (period || '12months');
var cached = cache.get(cacheKey);
if (cached) return $q.resolve(cached);
var deferred = $q.defer();
$http.get(API_CONFIG.baseUrl + '/transactions?period=' + (period || '12months'), {headers: {'Authorization': 'Bearer ' + API_CONFIG.authToken}})
.then(function(response) {cache.put(cacheKey, response.data); deferred.resolve(response.data);}, function(error) {deferred.reject(error);});
return deferred.promise;
};
}]);
})();
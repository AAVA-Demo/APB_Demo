(function() {
'use strict';
angular.module('creditCardApp.analytics').factory('TransactionDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
const factory = {};
const cache = $cacheFactory('transactionCache');
factory.getCategorizedTransactions = function(months) {
const deferred = $q.defer();
const cacheKey = 'txn_' + months;
const cached = cache.get(cacheKey);
if (cached) {
deferred.resolve(cached);
return deferred.promise;
}
$http.get('/api/transactions/categorized?months=' + months).then(function(response) {
cache.put(cacheKey, response.data);
deferred.resolve(response.data);
}).catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();
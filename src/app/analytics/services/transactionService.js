(function() {
'use strict';
angular.module('creditCardApp.analytics').service('transactionService', ['$http', '$q', '$cacheFactory', 'apiService', 'categorizationService', function($http, $q, $cacheFactory, apiService, categorizationService) {
var cache = $cacheFactory('transactionCache');
this.getSpendingAnalytics = function(filters) {
var params = {
startDate: filters.startDate ? filters.startDate.toISOString().split('T')[0] : null,
endDate: filters.endDate ? filters.endDate.toISOString().split('T')[0] : null,
category: filters.category,
cardId: filters.cardId
};
var cacheKey = JSON.stringify(params);
var cachedData = cache.get(cacheKey);
if(cachedData) {
return $q.resolve(cachedData);
}
var analyticsPromise = apiService.get('/api/analytics/spending', params);
var transactionsPromise = apiService.get('/api/transactions', params);
return $q.all([analyticsPromise, transactionsPromise]).then(function(results) {
var analytics = results[0];
var transactions = results[1];
transactions = categorizationService.validateCategories(transactions);
var result = {
analytics: analytics,
transactions: transactions
};
cache.put(cacheKey, result);
return result;
}, function(error) {
return $q.reject(error);
});
};
}]);
})();
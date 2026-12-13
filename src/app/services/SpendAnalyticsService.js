(function() {
'use strict';
angular.module('creditCardApp').factory('SpendAnalyticsService', ['$q', 'CardDataService', '$cacheFactory', function($q, CardDataService, $cacheFactory) {
var cache = $cacheFactory('spendAnalyticsCache');
var service = {
getMonthlyTrends: getMonthlyTrends,
clearCache: clearCache
};
return service;
function getMonthlyTrends(cardId) {
var deferred = $q.defer();
var cachedData = cache.get(cardId);
if (cachedData) {
deferred.resolve(cachedData);
return deferred.promise;
}
CardDataService.getMonthlyTrends(cardId)
.then(function(trends) {
cache.put(cardId, trends);
deferred.resolve(trends);
})
.catch(function(error) {
deferred.reject(error);
});
return deferred.promise;
}
function clearCache() {
cache.removeAll();
}
}]);
})();
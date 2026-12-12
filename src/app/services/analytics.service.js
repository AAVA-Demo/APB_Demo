(function() {
'use strict';
angular.module('creditCardApp').service('AnalyticsService', ['$http', '$q', 'ApiConfig', function($http, $q, ApiConfig) {
var cache = null;
var cacheTime = null;
var CACHE_TTL = 300000;
this.getSpendingAnalytics = function() {
if (cache && cacheTime && (Date.now() - cacheTime < CACHE_TTL)) {
return $q.resolve(cache);
}
return $http.get(ApiConfig.baseUrl + '/analytics/spending', {timeout: ApiConfig.timeout}).then(function(response) {
var data = {
categorySpending: response.data.categorySpending || [],
monthlyTrends: response.data.monthlyTrends || [],
cardWiseSpending: response.data.cardWiseSpending || [],
totalSpend: response.data.totalSpend || 0,
topCategory: response.data.topCategory || 'N/A'
};
cache = data;
cacheTime = Date.now();
return data;
}, function(error) {
console.error('Error fetching analytics:', error);
return $q.reject(error);
});
};
this.clearCache = function() {
cache = null;
cacheTime = null;
};
}]);
})();
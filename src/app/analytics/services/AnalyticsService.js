(function() {
'use strict';
angular.module('ccAnalyticsModule').service('AnalyticsService', ['ApiService', '$q', function(ApiService, $q) {
this.getCategorySpending = function() {
return ApiService.get('/analytics/category-spending').then(function(data) {
return data.map(function(category) {
return {
categoryName: category.categoryName,
totalSpend: category.totalSpend || 0,
transactionCount: category.transactionCount || 0,
percentage: category.percentage || 0
};
});
}).catch(function(error) {
console.error('Error fetching category spending:', error);
return $q.reject(error);
});
};
this.getMonthlyTrends = function() {
return ApiService.get('/analytics/monthly-trends').then(function(data) {
return data.map(function(trend) {
return {
month: trend.month,
totalSpend: trend.totalSpend || 0,
categoryBreakdown: trend.categoryBreakdown || []
};
});
}).catch(function(error) {
console.error('Error fetching monthly trends:', error);
return $q.reject(error);
});
};
}]);
})();
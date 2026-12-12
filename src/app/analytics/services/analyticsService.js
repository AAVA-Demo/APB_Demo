(function() {
'use strict';
angular.module('analytics').service('analyticsService', ['$http', '$q', 'apiService', 'categorizationService', 'dataAggregationFactory', function($http, $q, apiService, categorizationService, dataAggregationFactory) {
this.getSpendingAnalytics = function(userId, dateRange) {
var params = { userId: userId };
if (dateRange) {
if (dateRange.startDate) params.startDate = dateRange.startDate;
if (dateRange.endDate) params.endDate = dateRange.endDate;
}
return apiService.get('/transactions', params).then(function(response) {
var transactions = response.data.transactions || response.data || [];
var categorizedTransactions = categorizationService.categorize(transactions);
var categorySpending = dataAggregationFactory.aggregateByCategory(categorizedTransactions);
var monthlyTrends = dataAggregationFactory.aggregateMonthlyTrends(categorizedTransactions);
var cardWiseSpending = dataAggregationFactory.aggregateByCard(categorizedTransactions);
return {
userId: userId,
categorySpending: categorySpending,
monthlyTrends: monthlyTrends,
cardWiseSpending: cardWiseSpending,
dateRange: dateRange || { startDate: null, endDate: null }
};
}).catch(function(error) {
console.error('Error fetching analytics data:', error);
return $q.reject(error);
});
};
}]);
})();
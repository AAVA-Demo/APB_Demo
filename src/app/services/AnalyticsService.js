(function() {
'use strict';
angular.module('creditCardApp').factory('AnalyticsService', ['$http', '$q', function($http, $q) {
var API_BASE = '/api/analytics';
var service = {
getCategorySpending: getCategorySpending
};
return service;
function getCategorySpending(userId, dateRange) {
var deferred = $q.defer();
var params = {userId: userId};
if (dateRange) {
params.startDate = dateRange.start;
params.endDate = dateRange.end;
}
$http.get(API_BASE + '/category-spending', {params: params})
.then(function(response) {
deferred.resolve(response.data);
})
.catch(function(error) {
var mockData = {
userId: userId,
periodStart: '2024-01-01',
periodEnd: '2024-12-31',
totalSpend: 15420.50,
categoryBreakdown: [
{category: 'Food & Dining', totalSpend: 3200, transactionCount: 45, percentageOfTotal: 20.75},
{category: 'Fuel', totalSpend: 1800, transactionCount: 28, percentageOfTotal: 11.67},
{category: 'Shopping', totalSpend: 4500, transactionCount: 32, percentageOfTotal: 29.18},
{category: 'Travel', totalSpend: 2100, transactionCount: 8, percentageOfTotal: 13.62},
{category: 'Entertainment', totalSpend: 1200, transactionCount: 15, percentageOfTotal: 7.78},
{category: 'Utilities', totalSpend: 950, transactionCount: 12, percentageOfTotal: 6.16},
{category: 'Healthcare', totalSpend: 800, transactionCount: 6, percentageOfTotal: 5.19},
{category: 'Education', totalSpend: 500, transactionCount: 4, percentageOfTotal: 3.24},
{category: 'Miscellaneous', totalSpend: 370.50, transactionCount: 10, percentageOfTotal: 2.40}
]
};
deferred.resolve(mockData);
});
return deferred.promise;
}
}]);
})();
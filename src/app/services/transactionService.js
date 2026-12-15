(function() {
'use strict';
angular.module('creditCardApp').factory('transactionService', ['$http', '$q', function($http, $q) {
const API_BASE = '/api/transactions';
const mockCategoryData = [
{category: 'Food & Dining', totalAmount: 4250, transactionCount: 28, percentage: 26.8},
{category: 'Fuel', totalAmount: 2800, transactionCount: 12, percentage: 17.7},
{category: 'Shopping', totalAmount: 3500, transactionCount: 15, percentage: 22.1},
{category: 'Travel', totalAmount: 1800, transactionCount: 5, percentage: 11.4},
{category: 'Entertainment', totalAmount: 1200, transactionCount: 8, percentage: 7.6},
{category: 'Utilities', totalAmount: 950, transactionCount: 6, percentage: 6.0},
{category: 'Healthcare', totalAmount: 650, transactionCount: 3, percentage: 4.1},
{category: 'Education', totalAmount: 450, transactionCount: 2, percentage: 2.8},
{category: 'Miscellaneous', totalAmount: 247.50, transactionCount: 7, percentage: 1.5}
];
const mockTrendData = [
{month: '2024-07', totalSpend: 12450},
{month: '2024-08', totalSpend: 14200},
{month: '2024-09', totalSpend: 13800},
{month: '2024-10', totalSpend: 15100},
{month: '2024-11', totalSpend: 14650},
{month: '2024-12', totalSpend: 15847.50}
];
let categoryCache = {};
return {
getCategorizedSpending: function(cardId) {
const deferred = $q.defer();
const cacheKey = cardId || 'all';
if (categoryCache[cacheKey]) {
deferred.resolve(angular.copy(categoryCache[cacheKey]));
} else {
setTimeout(() => {
let data = angular.copy(mockCategoryData);
if (cardId) {
data = data.map(cat => ({
...cat,
totalAmount: cat.totalAmount * 0.6,
transactionCount: Math.floor(cat.transactionCount * 0.6)
}));
}
categoryCache[cacheKey] = data;
deferred.resolve(data);
}, 500);
}
return deferred.promise;
},
getMonthlyTrends: function(cardId) {
const deferred = $q.defer();
setTimeout(() => {
let data = angular.copy(mockTrendData);
if (cardId) {
data = data.map(trend => ({
...trend,
totalSpend: trend.totalSpend * 0.6
}));
}
deferred.resolve(data);
}, 500);
return deferred.promise;
}
};
}]);
})();
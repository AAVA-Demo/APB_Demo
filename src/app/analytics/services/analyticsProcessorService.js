(function() {
'use strict';
angular.module('analyticsModule').service('AnalyticsProcessorService', ['$filter', function($filter) {
var self = this;
self.aggregateByCategory = function(transactions) {
var categoryMap = {};
angular.forEach(transactions, function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0};
}
categoryMap[txn.category].totalAmount += txn.amount;
categoryMap[txn.category].transactionCount++;
});
var categoryArray = [];
var totalSpend = 0;
angular.forEach(categoryMap, function(cat) {
totalSpend += cat.totalAmount;
categoryArray.push(cat);
});
angular.forEach(categoryArray, function(cat) {
cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
});
return categoryArray;
};
self.computeMonthlyTrends = function(transactions) {
var monthMap = {};
angular.forEach(transactions, function(txn) {
var date = new Date(txn.transactionDate);
var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthMap[monthKey]) {
monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: []};
}
monthMap[monthKey].totalSpend += txn.amount;
});
var monthArray = [];
angular.forEach(monthMap, function(month) {
monthArray.push(month);
});
monthArray.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
return monthArray;
};
}]);
})();
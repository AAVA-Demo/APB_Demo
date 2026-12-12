angular.module('creditCardApp').service('analyticsService', ['$filter', '$q', function($filter, $q) {
var self = this;
self.aggregateByCategory = function(transactions) {
var categoryMap = {};
var totalAmount = 0;
angular.forEach(transactions, function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {category: txn.category, amount: 0, transactionCount: 0};
}
categoryMap[txn.category].amount += txn.amount;
categoryMap[txn.category].transactionCount++;
totalAmount += txn.amount;
});
var categorySpending = [];
angular.forEach(categoryMap, function(cat) {
cat.percentage = totalAmount > 0 ? (cat.amount / totalAmount * 100).toFixed(2) : 0;
categorySpending.push(cat);
});
return categorySpending;
};
self.calculateMonthlyTrends = function(transactions) {
var monthMap = {};
angular.forEach(transactions, function(txn) {
var monthKey = $filter('date')(txn.date, 'yyyy-MM');
if (!monthMap[monthKey]) {
monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
}
monthMap[monthKey].totalSpend += txn.amount;
if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
monthMap[monthKey].categoryBreakdown[txn.category] = 0;
}
monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
});
var monthlyTrends = [];
angular.forEach(monthMap, function(month) {
monthlyTrends.push(month);
});
return monthlyTrends.sort(function(a, b) {
return new Date(a.month) - new Date(b.month);
});
};
}]);
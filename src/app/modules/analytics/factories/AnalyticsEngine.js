(function() {
'use strict';
angular.module('spendingAnalytics')
.factory('AnalyticsEngine', ['CategorizationService', function(CategorizationService) {
return {
getSpendingAnalytics: function(transactions) {
var categorizedTransactions = transactions.map(function(txn) {
txn.category = CategorizationService.categorize(txn);
return txn;
});
var categorySpending = this.aggregateByCategory(categorizedTransactions);
var monthlyTrends = this.aggregateByMonth(categorizedTransactions);
return {
categorySpending: categorySpending,
monthlyTrends: monthlyTrends
};
},
aggregateByCategory: function(transactions) {
var categoryMap = {};
var totalAmount = 0;
transactions.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {
category: txn.category,
totalAmount: 0,
transactionCount: 0,
percentage: 0
};
}
categoryMap[txn.category].totalAmount += txn.amount;
categoryMap[txn.category].transactionCount++;
totalAmount += txn.amount;
});
var categoryArray = [];
for (var cat in categoryMap) {
var item = categoryMap[cat];
item.percentage = totalAmount > 0 ? Math.round((item.totalAmount / totalAmount) * 100 * 100) / 100 : 0;
categoryArray.push(item);
}
return categoryArray.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
},
aggregateByMonth: function(transactions) {
var monthMap = {};
transactions.forEach(function(txn) {
var date = new Date(txn.transactionDate);
var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthMap[monthKey]) {
monthMap[monthKey] = {
month: date.toLocaleString('default', { month: 'short' }),
year: date.getFullYear(),
totalSpend: 0,
categoryBreakdown: {}
};
}
monthMap[monthKey].totalSpend += txn.amount;
if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
monthMap[monthKey].categoryBreakdown[txn.category] = 0;
}
monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
});
var monthArray = [];
for (var key in monthMap) {
monthArray.push(monthMap[key]);
}
return monthArray.sort(function(a, b) {
var dateA = new Date(a.year, parseInt(a.month));
var dateB = new Date(b.year, parseInt(b.month));
return dateA - dateB;
});
}
};
}]);
})();
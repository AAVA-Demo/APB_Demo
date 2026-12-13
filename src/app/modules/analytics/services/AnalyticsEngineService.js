(function() {
'use strict';
angular.module('analyticsModule')
.service('AnalyticsEngineService', ['TransactionDataFactory', 'CategoryClassificationFactory', '$q', function(TransactionDataFactory, CategoryClassificationFactory, $q) {
this.getSpendingAnalytics = function(dateRange) {
var promises = {
transactions: TransactionDataFactory.query({ startDate: dateRange.startDate, endDate: dateRange.endDate }).$promise,
categories: CategoryClassificationFactory.query({ startDate: dateRange.startDate, endDate: dateRange.endDate }).$promise
};
return $q.all(promises).then(function(results) {
var transactions = results.transactions;
var categories = results.categories;
var categoryBreakdown = [];
var monthlyTrends = [];
var totalSpend = 0;
var categoryMap = {};
categories.forEach(function(cat) {
categoryMap[cat.category] = cat;
totalSpend += cat.amount || 0;
});
for (var catName in categoryMap) {
var cat = categoryMap[catName];
categoryBreakdown.push({
category: catName,
amount: cat.amount,
percentage: totalSpend > 0 ? (cat.amount / totalSpend) * 100 : 0,
transactionCount: cat.transactionCount || 0
});
}
var monthMap = {};
transactions.forEach(function(txn) {
var txnDate = new Date(txn.date);
var monthKey = txnDate.getFullYear() + '-' + (txnDate.getMonth() + 1);
if (!monthMap[monthKey]) {
monthMap[monthKey] = {
month: monthKey,
totalAmount: 0,
categoryBreakdown: {}
};
}
monthMap[monthKey].totalAmount += txn.amount || 0;
var category = txn.category || 'Miscellaneous';
if (!monthMap[monthKey].categoryBreakdown[category]) {
monthMap[monthKey].categoryBreakdown[category] = 0;
}
monthMap[monthKey].categoryBreakdown[category] += txn.amount || 0;
});
for (var month in monthMap) {
monthlyTrends.push(monthMap[month]);
}
monthlyTrends.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
return {
categoryBreakdown: categoryBreakdown,
monthlyTrends: monthlyTrends,
totalSpend: totalSpend,
dateRange: dateRange,
lastUpdated: new Date()
};
});
};
}]);
})();
(function() {
'use strict';
angular.module('creditCardApp')
.service('VisualizationService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
this.getCategoryWiseSpending = function(dateRange) {
var params = dateRange || {};
return TransactionDataFactory.getTransactions(params)
.then(function(transactions) {
var categorized = CategorizationService.categorizeTransactions(transactions);
var categoryMap = {};
var total = 0;
categorized.forEach(function(txn) {
var cat = txn.category;
if (!categoryMap[cat]) {
categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
}
categoryMap[cat].totalAmount += txn.amount;
categoryMap[cat].transactionCount += 1;
total += txn.amount;
});
var result = [];
for (var cat in categoryMap) {
if (categoryMap.hasOwnProperty(cat)) {
categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalAmount / total * 100) : 0;
result.push(categoryMap[cat]);
}
}
return result;
})
.catch(function(error) {
return $q.reject(error);
});
};
this.getMonthlyTrends = function() {
var params = { period: '12months' };
return TransactionDataFactory.getTransactions(params)
.then(function(transactions) {
var monthMap = {};
transactions.forEach(function(txn) {
var date = new Date(txn.transactionDate);
var key = date.getFullYear() + '-' + (date.getMonth() + 1);
if (!monthMap[key]) {
monthMap[key] = {
month: date.toLocaleString('default', { month: 'short' }),
year: date.getFullYear(),
totalSpend: 0,
categoryBreakdown: []
};
}
monthMap[key].totalSpend += txn.amount;
});
var result = [];
for (var key in monthMap) {
if (monthMap.hasOwnProperty(key)) {
result.push(monthMap[key]);
}
}
result.sort(function(a, b) {
return (a.year * 12 + parseInt(a.month)) - (b.year * 12 + parseInt(b.month));
});
return result;
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();
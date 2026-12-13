(function() {
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsDataService', ['$q', 'TransactionDataFactory', function($q, TransactionDataFactory) {
const service = this;
service.getSpendingAnalytics = function() {
return TransactionDataFactory.getCategorizedTransactions(12).then(function(transactions) {
const categoryMap = {};
const monthMap = {};
let totalSpend = 0;
transactions.forEach(function(txn) {
const category = txn.category || 'Miscellaneous';
const month = txn.month;
const amount = txn.amount || 0;
if (!categoryMap[category]) {
categoryMap[category] = 0;
}
categoryMap[category] += amount;
if (!monthMap[month]) {
monthMap[month] = 0;
}
monthMap[month] += amount;
totalSpend += amount;
});
const categoryBreakdown = Object.keys(categoryMap).map(function(cat) {
return {
category: cat,
amount: categoryMap[cat],
percentage: totalSpend > 0 ? (categoryMap[cat] / totalSpend * 100) : 0
};
});
const monthlyTrends = Object.keys(monthMap).sort().map(function(month) {
return {
month: month,
totalSpend: monthMap[month]
};
});
return {
categoryBreakdown: categoryBreakdown,
monthlyTrends: monthlyTrends,
totalSpend: totalSpend
};
});
};
}]);
})();
(function() {
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
var self = this;
self.computeAnalytics = function(categorizedTransactions) {
var monthlyTrends = {};
var categorySpending = {};
var totalSpend = 0;
categorizedTransactions.forEach(function(txn) {
var month = txn.transactionDate.substring(0, 7);
if (!monthlyTrends[month]) {
monthlyTrends[month] = {month: month, totalSpend: 0, categoryBreakdown: {}};
}
monthlyTrends[month].totalSpend += txn.amount;
if (!monthlyTrends[month].categoryBreakdown[txn.category]) {
monthlyTrends[month].categoryBreakdown[txn.category] = 0;
}
monthlyTrends[month].categoryBreakdown[txn.category] += txn.amount;
if (!categorySpending[txn.category]) {
categorySpending[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, percentageOfTotal: 0};
}
categorySpending[txn.category].totalAmount += txn.amount;
categorySpending[txn.category].transactionCount += 1;
totalSpend += txn.amount;
});
Object.keys(categorySpending).forEach(function(cat) {
categorySpending[cat].percentageOfTotal = (categorySpending[cat].totalAmount / totalSpend * 100).toFixed(2);
});
return {
monthlyTrends: Object.values(monthlyTrends),
categorySpending: Object.values(categorySpending)
};
};
}]);
})();
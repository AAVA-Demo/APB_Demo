(function() {
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsCalculationService', AnalyticsCalculationService);
AnalyticsCalculationService.$inject = ['CategorizationFactory'];
function AnalyticsCalculationService(CategorizationFactory) {
var vm = this;
vm.calculateCategorySpending = calculateCategorySpending;
function calculateCategorySpending(transactions) {
var categorized = CategorizationFactory.categorizeTransactions(transactions);
var categoryMap = {};
var totalSpend = 0;
categorized.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {category: txn.category, totalSpent: 0, transactionCount: 0};
}
categoryMap[txn.category].totalSpent += txn.amount;
categoryMap[txn.category].transactionCount += 1;
totalSpend += txn.amount;
});
var breakdown = Object.keys(categoryMap).map(function(cat) {
var item = categoryMap[cat];
item.percentageOfTotal = (item.totalSpent / totalSpend * 100).toFixed(2);
return item;
}).sort(function(a, b) { return b.totalSpent - a.totalSpent; });
var topCategory = breakdown.length > 0 ? breakdown[0].category : 'N/A';
return {
userId: 'user-001',
month: 'January 2024',
categoryBreakdown: breakdown,
totalSpend: totalSpend,
topCategory: topCategory
};
}
}
})();
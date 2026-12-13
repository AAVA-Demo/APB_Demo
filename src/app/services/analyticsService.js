(function() {
'use strict';
angular.module('creditCardApp').service('analyticsService', AnalyticsService);
AnalyticsService.$inject = ['transactionDataService', 'categorizationService'];
function AnalyticsService(transactionDataService, categorizationService) {
var vm = this;
var cachedAnalytics = null;
vm.getSpendingAnalytics = getSpendingAnalytics;
vm.getFilteredAnalytics = getFilteredAnalytics;
function getSpendingAnalytics(dateRange) {
if (cachedAnalytics) {
return Promise.resolve(cachedAnalytics);
}
return transactionDataService.fetchTransactions(12).then(function(transactions) {
return categorizationService.categorizeTransactions(transactions);
}).then(function(categorizedTransactions) {
var monthlyTrends = calculateMonthlyTrends(categorizedTransactions);
var categoryBreakdown = calculateCategoryBreakdown(categorizedTransactions);
var analytics = {
monthlyTrends: monthlyTrends,
categoryBreakdown: categoryBreakdown,
dateRange: {start: new Date(new Date().setMonth(new Date().getMonth() - 12)), end: new Date()}
};
cachedAnalytics = analytics;
return analytics;
});
}
function getFilteredAnalytics(filter) {
if (!cachedAnalytics) {
return getSpendingAnalytics();
}
var filtered = angular.copy(cachedAnalytics);
if (filter.category) {
filtered.categoryBreakdown = filtered.categoryBreakdown.filter(function(cat) {
return cat.category === filter.category;
});
}
if (filter.startDate && filter.endDate) {
filtered.monthlyTrends = filtered.monthlyTrends.filter(function(trend) {
var trendDate = new Date(trend.month);
return trendDate >= new Date(filter.startDate) && trendDate <= new Date(filter.endDate);
});
}
return Promise.resolve(filtered);
}
function calculateMonthlyTrends(transactions) {
var trends = {};
transactions.forEach(function(txn) {
var monthKey = txn.date.getFullYear() + '-' + (txn.date.getMonth() + 1);
if (!trends[monthKey]) {
trends[monthKey] = {month: monthKey, totalSpend: 0};
}
trends[monthKey].totalSpend += txn.amount;
});
return Object.values(trends);
}
function calculateCategoryBreakdown(transactions) {
var breakdown = {};
transactions.forEach(function(txn) {
if (!breakdown[txn.category]) {
breakdown[txn.category] = {category: txn.category, amount: 0, percentage: 0};
}
breakdown[txn.category].amount += txn.amount;
});
var total = Object.values(breakdown).reduce(function(sum, cat) { return sum + cat.amount; }, 0);
Object.values(breakdown).forEach(function(cat) {
cat.percentage = (cat.amount / total * 100).toFixed(2);
});
return Object.values(breakdown);
}
}
})();
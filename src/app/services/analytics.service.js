angular.module('creditCardApp').service('analyticsService', ['transactionDataFactory', 'categoryClassificationService', '$q', function(transactionDataFactory, categoryClassificationService, $q) {
this.fetchTransactionAnalytics = function(filters) {
const deferred = $q.defer();
transactionDataFactory.getTransactions(filters).then(function(transactions) {
const categorized = categoryClassificationService.classifyTransactions(transactions);
const categoryData = aggregateByCategory(categorized);
const trendData = aggregateByMonth(categorized);
deferred.resolve({categoryData: categoryData, trendData: trendData});
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
function aggregateByCategory(transactions) {
const categoryMap = {};
transactions.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
}
categoryMap[txn.category].totalAmount += txn.amount;
categoryMap[txn.category].transactionCount++;
});
const total = Object.values(categoryMap).reduce((sum, cat) => sum + cat.totalAmount, 0);
Object.values(categoryMap).forEach(function(cat) {
cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(2) : 0;
});
return Object.values(categoryMap);
}
function aggregateByMonth(transactions) {
const monthMap = {};
transactions.forEach(function(txn) {
const month = new Date(txn.transactionDate).toISOString().substring(0, 7);
if (!monthMap[month]) {
monthMap[month] = {month: month, totalSpend: 0, categoryBreakdown: {}};
}
monthMap[month].totalSpend += txn.amount;
if (!monthMap[month].categoryBreakdown[txn.category]) {
monthMap[month].categoryBreakdown[txn.category] = 0;
}
monthMap[month].categoryBreakdown[txn.category] += txn.amount;
});
return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
}
}]);
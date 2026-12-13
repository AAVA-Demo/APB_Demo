(function() {
'use strict';
angular.module('creditCard.analytics').factory('TransactionAggregationService', [function() {
const service = {
aggregateByCategory: aggregateByCategory,
aggregateByMonth: aggregateByMonth
};
return service;
function aggregateByCategory(transactions) {
const categoryMap = {};
let totalSpend = 0;
transactions.forEach(tx => {
if (!categoryMap[tx.category]) {
categoryMap[tx.category] = {category: tx.category, totalAmount: 0, transactionCount: 0};
}
categoryMap[tx.category].totalAmount += tx.amount;
categoryMap[tx.category].transactionCount++;
totalSpend += tx.amount;
});
const categoryData = Object.values(categoryMap).map(cat => {
cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(1) : 0;
return cat;
});
return categoryData.sort((a, b) => b.totalAmount - a.totalAmount);
}
function aggregateByMonth(transactions) {
const monthMap = {};
transactions.forEach(tx => {
const date = new Date(tx.transactionDate);
const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
if (!monthMap[monthKey]) {
monthMap[monthKey] = {month: monthKey, totalSpend: 0};
}
monthMap[monthKey].totalSpend += tx.amount;
});
const trendData = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
return trendData;
}
}]);
})();
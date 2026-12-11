(function() {
'use strict';
angular.module('creditCardApp')
.service('AnalyticsEngineService', ['CATEGORIES', function(CATEGORIES) {
this.aggregateByCategory = function(transactions) {
if (!transactions || !transactions.length) return [];
const categoryMap = {};
CATEGORIES.forEach(function(cat) {
categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
});
transactions.forEach(function(t) {
const cat = t.category || 'Miscellaneous';
if (categoryMap[cat]) {
categoryMap[cat].totalAmount += t.amount || 0;
categoryMap[cat].transactionCount += 1;
}
});
const total = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
const result = [];
for (const key in categoryMap) {
if (categoryMap.hasOwnProperty(key)) {
const item = categoryMap[key];
item.percentage = total > 0 ? (item.totalAmount / total * 100).toFixed(2) : 0;
result.push(item);
}
}
return result;
};
this.computeMonthlyTrends = function(transactions) {
if (!transactions || !transactions.length) return [];
const monthMap = {};
transactions.forEach(function(t) {
const date = new Date(t.date);
const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthMap[monthKey]) {
monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
}
monthMap[monthKey].totalSpend += t.amount || 0;
monthMap[monthKey].transactions.push(t);
});
const trends = [];
for (const key in monthMap) {
if (monthMap.hasOwnProperty(key)) {
const item = monthMap[key];
trends.push({
month: item.month,
totalSpend: item.totalSpend,
categoryBreakdown: this.aggregateByCategory(item.transactions)
});
}
}
trends.sort(function(a, b) { return a.month.localeCompare(b.month); });
return trends;
};
}]);
})();
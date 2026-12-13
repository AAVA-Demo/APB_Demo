(function() {
'use strict';
angular.module('ccAnalyticsModule').factory('DataAggregationFactory', function() {
return {
filterByCategory: function(transactions, category) {
if (!category || category === '') {
return transactions;
}
return transactions.filter(function(txn) {
return txn.category === category;
});
},
aggregateByMonth: function(transactions) {
const monthlyData = {};
transactions.forEach(function(txn) {
const monthKey = txn.date.toISOString().substring(0, 7);
if (!monthlyData[monthKey]) {
monthlyData[monthKey] = {month: monthKey, totalSpend: 0, transactions: []};
}
monthlyData[monthKey].totalSpend += txn.amount;
monthlyData[monthKey].transactions.push(txn);
});
return Object.values(monthlyData).sort(function(a, b) {
return a.month.localeCompare(b.month);
});
},
aggregateByCategory: function(transactions) {
const categoryData = {};
transactions.forEach(function(txn) {
if (!categoryData[txn.category]) {
categoryData[txn.category] = {categoryName: txn.category, totalSpend: 0, transactionCount: 0};
}
categoryData[txn.category].totalSpend += txn.amount;
categoryData[txn.category].transactionCount++;
});
const total = Object.values(categoryData).reduce(function(sum, cat) {
return sum + cat.totalSpend;
}, 0);
Object.values(categoryData).forEach(function(cat) {
cat.percentage = total > 0 ? (cat.totalSpend / total) * 100 : 0;
});
return Object.values(categoryData);
}
};
});
})();
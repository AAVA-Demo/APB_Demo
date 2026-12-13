(function() {
'use strict';
angular.module('spendingAnalytics')
.factory('SpendingAggregatorFactory', [function() {
return {
aggregateByCategory: function(transactions) {
var categoryMap = {};
var totalSpending = 0;
transactions.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {
category: txn.category,
totalAmount: 0,
transactionCount: 0,
percentage: 0
};
}
categoryMap[txn.category].totalAmount += txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpending += txn.amount;
});
var result = Object.keys(categoryMap).map(function(key) {
var item = categoryMap[key];
item.percentage = totalSpending > 0 ? (item.totalAmount / totalSpending) * 100 : 0;
return item;
});
return result.sort(function(a, b) {
return b.totalAmount - a.totalAmount;
});
}
};
}]);
})();
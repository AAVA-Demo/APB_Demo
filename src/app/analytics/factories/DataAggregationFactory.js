(function() {
'use strict';
angular.module('spendingAnalyticsModule').factory('DataAggregationFactory', [function() {
return {
aggregateByCategory: function(transactions) {
const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
const categoryMap = categories.reduce((acc, cat) => {
acc[cat] = 0;
return acc;
}, {});
transactions.forEach(txn => {
if (categoryMap.hasOwnProperty(txn.category)) {
categoryMap[txn.category] += txn.amount;
}
});
return categoryMap;
},
aggregateByCard: function(transactions) {
const cardMap = new Map();
transactions.forEach(txn => {
if (!cardMap.has(txn.cardId)) {
cardMap.set(txn.cardId, 0);
}
cardMap.set(txn.cardId, cardMap.get(txn.cardId) + txn.amount);
});
const result = {};
cardMap.forEach((value, key) => {
result[key] = value;
});
return result;
},
aggregateByMonth: function(transactions) {
const monthMap = new Map();
transactions.forEach(txn => {
const date = new Date(txn.transactionDate);
const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
if (!monthMap.has(monthKey)) {
monthMap.set(monthKey, 0);
}
monthMap.set(monthKey, monthMap.get(monthKey) + txn.amount);
});
const result = [];
const sortedKeys = Array.from(monthMap.keys()).sort();
sortedKeys.forEach(key => {
const [year, month] = key.split('-');
const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
result.push({month: monthNames[parseInt(month) - 1] + ' ' + year, total: monthMap.get(key)});
});
return result;
}
};
}]);
})();
(function() {
'use strict';
angular.module('creditCardApp')
.service('SpendCalculatorService', ['TransactionApiFactory', 'CategorizationService', '$q', function(TransactionApiFactory, CategorizationService, $q) {
var self = this;
self.getCategorySpend = function(startDate, endDate) {
return TransactionApiFactory.getTransactions(startDate, endDate)
.then(function(transactions) {
var categoryMap = {};
angular.forEach(CategorizationService.categories, function(cat) {
categoryMap[cat] = {
category: cat,
totalSpend: 0,
transactionCount: 0,
monthlyBreakdown: {}
};
});
angular.forEach(transactions, function(txn) {
var cat = CategorizationService.validateCategory(txn.category);
categoryMap[cat].totalSpend += txn.amount;
categoryMap[cat].transactionCount++;
var monthKey = txn.date.substring(0, 7);
if (!categoryMap[cat].monthlyBreakdown[monthKey]) {
categoryMap[cat].monthlyBreakdown[monthKey] = 0;
}
categoryMap[cat].monthlyBreakdown[monthKey] += txn.amount;
});
var result = [];
angular.forEach(categoryMap, function(value, key) {
var monthlyArray = [];
angular.forEach(value.monthlyBreakdown, function(amount, month) {
monthlyArray.push({ month: month, amount: amount });
});
value.monthlyBreakdown = monthlyArray.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
result.push(value);
});
return result;
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();
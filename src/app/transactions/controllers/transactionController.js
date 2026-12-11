(function() {
'use strict';
angular.module('creditCardApp').controller('TransactionController', ['$scope', 'transactionService', 'categoryClassifier', function($scope, transactionService, categoryClassifier) {
const vm = this;
vm.transactions = [];
vm.categorySpending = [];
vm.loading = true;
vm.filters = {
category: '',
searchText: '',
dateFrom: null,
dateTo: null
};
vm.loadTransactions = function() {
vm.loading = true;
transactionService.getTransactions().then(function(data) {
vm.transactions = data.map(function(txn) {
txn.category = categoryClassifier.categorize(txn);
return txn;
});
vm.calculateCategorySpending();
vm.loading = false;
}).catch(function(error) {
console.error('Error loading transactions:', error);
vm.loading = false;
});
};
vm.calculateCategorySpending = function() {
const categoryMap = {};
vm.transactions.forEach(function(txn) {
if (!categoryMap[txn.category]) {
categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
}
categoryMap[txn.category].totalAmount += txn.amount;
categoryMap[txn.category].transactionCount++;
});
const total = Object.values(categoryMap).reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
vm.categorySpending = Object.values(categoryMap).map(function(cat) {
cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(1) : 0;
return cat;
});
};
vm.applyFilter = function() {
vm.calculateCategorySpending();
};
vm.loadTransactions();
}]);
})();
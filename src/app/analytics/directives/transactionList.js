(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('transactionList', function() {
return {
restrict: 'E',
scope: {
transactions: '='
},
templateUrl: 'src/app/analytics/views/transactionList.html',
link: function(scope) {
scope.currentPage = 1;
scope.pageSize = 10;
scope.sortField = 'transactionDate';
scope.sortReverse = true;
scope.searchText = '';
scope.filteredTransactions = function() {
var filtered = scope.transactions;
if(scope.searchText) {
filtered = filtered.filter(function(txn) {
return (txn.merchantName && txn.merchantName.toLowerCase().indexOf(scope.searchText.toLowerCase()) > -1) ||
(txn.category && txn.category.toLowerCase().indexOf(scope.searchText.toLowerCase()) > -1);
});
}
return filtered;
};
scope.sortBy = function(field) {
if(scope.sortField === field) {
scope.sortReverse = !scope.sortReverse;
} else {
scope.sortField = field;
scope.sortReverse = false;
}
};
scope.numberOfPages = function() {
return Math.ceil(scope.filteredTransactions().length / scope.pageSize);
};
scope.pagedTransactions = function() {
var filtered = scope.filteredTransactions();
var sorted = filtered.sort(function(a, b) {
var aVal = a[scope.sortField];
var bVal = b[scope.sortField];
if(scope.sortReverse) {
return aVal > bVal ? -1 : (aVal < bVal ? 1 : 0);
} else {
return aVal < bVal ? -1 : (aVal > bVal ? 1 : 0);
}
});
var start = (scope.currentPage - 1) * scope.pageSize;
return sorted.slice(start, start + scope.pageSize);
};
}
};
});
})();
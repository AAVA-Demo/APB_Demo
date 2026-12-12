(function() {
'use strict';
angular.module('transactionManagement').service('TransactionService', ['TransactionAPI', '$q', function(TransactionAPI, $q) {
this.getTransactions = function(filters) {
return TransactionAPI.fetchTransactions(filters);
};
this.getTransactionById = function(id) {
return TransactionAPI.fetchTransactionById(id);
};
this.applyClientSideFilter = function(transactions, searchTerm) {
if (!searchTerm) return transactions;
const term = searchTerm.toLowerCase();
return transactions.filter(t => 
t.merchant.toLowerCase().includes(term) ||
t.category.toLowerCase().includes(term) ||
t.transactionId.toLowerCase().includes(term)
);
};
}]);
})();
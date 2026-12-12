(function() {
'use strict';
angular.module('creditCardApp.transactions').service('TransactionService', ['TransactionAPI', '$q', TransactionService]);
function TransactionService(TransactionAPI, $q) {
var cache = null;
this.getTransactions = function() {
if (cache) {
return $q.resolve(cache);
}
return TransactionAPI.getTransactions().then(function(transactions) {
cache = transactions;
return transactions;
}).catch(function(error) {
console.error('Error fetching transactions:', error);
throw error;
});
};
this.clearCache = function() {
cache = null;
};
}
})();
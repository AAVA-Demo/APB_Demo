angular.module('creditCardApp').service('categoryClassificationService', [function() {
const validCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
this.classifyTransactions = function(transactions) {
return transactions.map(function(txn) {
if (!txn.category || validCategories.indexOf(txn.category) === -1) {
txn.category = 'Miscellaneous';
}
return txn;
});
};
}]);
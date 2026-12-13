(function() {
'use strict';
angular.module('creditCardApp.analytics').factory('CategorizationFactory', CategorizationFactory);
CategorizationFactory.$inject = [];
function CategorizationFactory() {
var validCategories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
return {
categorizeTransactions: categorizeTransactions
};
function categorizeTransactions(transactions) {
return transactions.map(function(txn) {
if (validCategories.indexOf(txn.category) === -1) {
txn.category = 'Miscellaneous';
}
return txn;
});
}
}
})();
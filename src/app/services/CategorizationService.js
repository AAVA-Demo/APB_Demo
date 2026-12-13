(function() {
'use strict';
angular.module('creditCardApp').service('CategorizationService', ['TransactionDataFactory', function(TransactionDataFactory) {
var self = this;
var mccMapping = {
'5411': 'Food & Dining', '5812': 'Food & Dining', '5814': 'Food & Dining',
'5541': 'Fuel', '5542': 'Fuel',
'5311': 'Shopping', '5651': 'Shopping', '5661': 'Shopping',
'3000': 'Travel', '4511': 'Travel', '4722': 'Travel',
'7832': 'Entertainment', '7929': 'Entertainment',
'4900': 'Utilities', '4814': 'Utilities',
'8011': 'Healthcare', '8021': 'Healthcare',
'8211': 'Education', '8220': 'Education'
};
self.categorizeTransactions = function(transactions) {
return transactions.map(function(txn) {
var category = mccMapping[txn.merchantCategoryCode] || 'Miscellaneous';
txn.category = category;
return txn;
});
};
}]);
})();
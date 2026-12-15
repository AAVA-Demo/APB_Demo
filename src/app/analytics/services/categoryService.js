(function() {
'use strict';
angular.module('analyticsModule').service('CategoryService', ['$filter', function($filter) {
var self = this;
var categories = ['Food', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
self.classifyTransactions = function(transactions) {
angular.forEach(transactions, function(txn) {
if (!txn.category || categories.indexOf(txn.category) === -1) {
txn.category = 'Miscellaneous';
}
});
return transactions;
};
self.getCategories = function() {
return categories;
};
}]);
})();
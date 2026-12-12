(function() {
'use strict';
angular.module('app.analytics').factory('CategoryFilterFactory', [function() {
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
return {
getCategories: function() {return categories;},
filterTransactions: function(transactions, category) {
if (!category) return transactions;
return transactions.filter(function(t) {return t.category === category;});
}
};
}]);
})();
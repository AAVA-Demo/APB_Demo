(function() {
'use strict';
angular.module('creditCardApp.analytics').filter('categoryFilter', [categoryFilter]);
function categoryFilter() {
return function(transactions, category) {
if (!category) return transactions;
return transactions.filter(function(txn) {
return txn.category === category;
});
};
}
})();
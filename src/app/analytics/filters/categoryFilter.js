(function() {
'use strict';
angular.module('ccAnalyticsModule').filter('categoryFilter', function() {
return function(transactions, category) {
if (!category || category === '') {
return transactions;
}
return transactions.filter(function(txn) {
return txn.category === category;
});
};
});
})();
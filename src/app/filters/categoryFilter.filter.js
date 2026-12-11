(function() {
'use strict';
angular.module('creditCardApp')
.filter('categoryFilter', [function() {
return function(transactions, selectedCategory) {
if (!selectedCategory || !transactions) {
return transactions;
}
return transactions.filter(function(t) {
return t.category === selectedCategory;
});
};
}]);
})();
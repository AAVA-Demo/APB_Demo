(function() {
'use strict';
angular.module('creditCardApp').filter('customCurrency', ['$filter', function($filter) {
return function(amount, symbol) {
if (!amount && amount !== 0) return '';
var currencySymbol = symbol || '$';
return currencySymbol + $filter('number')(amount, 2);
};
}]);
})();
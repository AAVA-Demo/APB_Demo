(function() {
'use strict';
angular.module('transactionModule').filter('transactionDate', function() {
return function(input) {
if (!input) return '';
var date = new Date(input);
return date.toLocaleDateString('en-US', {year: 'numeric', month: 'short', day: 'numeric'});
};
}).filter('transactionCurrency', ['$filter', function($filter) {
return function(input, currencyCode) {
return $filter('currency')(input, currencyCode || '$');
};
}]).filter('transactionStatus', function() {
return function(input) {
if (!input) return '';
return input.charAt(0).toUpperCase() + input.slice(1);
};
});
})();
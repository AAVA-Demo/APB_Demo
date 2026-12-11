(function() {
'use strict';
angular.module('creditCardApp')
.service('CategoryService', ['CATEGORIES', function(CATEGORIES) {
const mccMap = {
'5411': 'Food & Dining',
'5812': 'Food & Dining',
'5541': 'Fuel',
'5542': 'Fuel',
'5311': 'Shopping',
'5651': 'Shopping',
'4511': 'Travel',
'3000': 'Travel',
'7832': 'Entertainment',
'7922': 'Entertainment',
'4900': 'Utilities',
'8011': 'Healthcare',
'8211': 'Education'
};
this.getCategories = function() {
return CATEGORIES;
};
this.classifyTransactions = function(transactions) {
if (!transactions || !transactions.length) return [];
return transactions.map(function(t) {
if (t.category && CATEGORIES.indexOf(t.category) !== -1) {
return t;
}
const category = mccMap[t.mcc] || 'Miscellaneous';
return angular.extend({}, t, { category: category });
});
};
}]);
})();
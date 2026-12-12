(function() {
'use strict';
angular.module('spendingAnalytics')
.service('CategorizationService', ['$http', function($http) {
var self = this;
var categoryKeywords = {
'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
'Fuel': ['gas', 'fuel', 'petrol', 'diesel', 'station'],
'Shopping': ['store', 'shop', 'mall', 'retail', 'amazon', 'flipkart'],
'Travel': ['airline', 'hotel', 'travel', 'booking', 'uber', 'ola'],
'Entertainment': ['cinema', 'movie', 'theatre', 'netflix', 'spotify'],
'Utilities': ['electric', 'water', 'gas', 'internet', 'phone', 'utility'],
'Healthcare': ['hospital', 'clinic', 'pharmacy', 'medical', 'doctor'],
'Education': ['university', 'school', 'college', 'education', 'course'],
'Miscellaneous': []
};
self.categorize = function(transaction) {
if (transaction.category) {
return transaction.category;
}
var merchant = (transaction.merchant || '').toLowerCase();
var description = (transaction.description || '').toLowerCase();
for (var category in categoryKeywords) {
var keywords = categoryKeywords[category];
for (var i = 0; i < keywords.length; i++) {
if (merchant.indexOf(keywords[i]) !== -1 || description.indexOf(keywords[i]) !== -1) {
return category;
}
}
}
return 'Miscellaneous';
};
}]);
})();
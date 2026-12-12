(function() {
'use strict';
angular.module('analytics').service('categorizationService', function() {
var categoryKeywords = {
'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger', 'starbucks'],
'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon', 'chevron'],
'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'rental'],
'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'concert', 'theater'],
'Utilities': ['electric', 'water', 'gas bill', 'internet', 'phone'],
'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical'],
'Education': ['school', 'university', 'course', 'tuition', 'books'],
'Miscellaneous': []
};
this.categorize = function(transactions) {
if (!transactions || !transactions.length) return [];
return transactions.map(function(txn) {
if (txn.category) return txn;
var merchant = (txn.merchant || '').toLowerCase();
var description = (txn.description || '').toLowerCase();
var detectedCategory = 'Miscellaneous';
for (var category in categoryKeywords) {
var keywords = categoryKeywords[category];
for (var i = 0; i < keywords.length; i++) {
if (merchant.indexOf(keywords[i]) !== -1 || description.indexOf(keywords[i]) !== -1) {
detectedCategory = category;
break;
}
}
if (detectedCategory !== 'Miscellaneous') break;
}
txn.category = detectedCategory;
return txn;
});
};
});
})();
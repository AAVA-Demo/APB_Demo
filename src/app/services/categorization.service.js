(function() {
'use strict';
angular.module('creditCardApp')
.service('CategorizationService', ['SpendingCategoriesConstant', function(SpendingCategoriesConstant) {
var rules = {
'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
'Fuel': ['fuel', 'gas', 'petrol', 'diesel', 'shell', 'bp'],
'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight', 'booking'],
'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game', 'theatre'],
'Utilities': ['electric', 'water', 'internet', 'phone', 'utility', 'bill'],
'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical', 'health'],
'Education': ['school', 'university', 'course', 'tuition', 'book', 'education']
};
this.categorizeTransactions = function(transactions) {
if (!transactions || transactions.length === 0) {
return [];
}
return transactions.map(function(txn) {
var category = 'Miscellaneous';
if (txn.category) {
category = txn.category;
} else {
var merchant = (txn.merchant || '').toLowerCase();
var desc = (txn.description || '').toLowerCase();
for (var cat in rules) {
if (rules.hasOwnProperty(cat)) {
var keywords = rules[cat];
for (var i = 0; i < keywords.length; i++) {
if (merchant.indexOf(keywords[i]) !== -1 || desc.indexOf(keywords[i]) !== -1) {
category = cat;
break;
}
}
if (category !== 'Miscellaneous') {
break;
}
}
}
}
return {
transactionId: txn.transactionId,
cardId: txn.cardId,
amount: txn.amount,
category: category,
merchant: txn.merchant,
transactionDate: txn.transactionDate,
description: txn.description
};
});
};
}]);
})();
angular.module('creditCardApp').factory('CategorizationFactory', [function() {
const CATEGORY_KEYWORDS = {
'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
'Fuel': ['fuel', 'gas', 'petrol', 'diesel'],
'Shopping': ['mall', 'store', 'shop', 'retail', 'amazon', 'flipkart'],
'Travel': ['airline', 'hotel', 'travel', 'uber', 'ola', 'taxi'],
'Entertainment': ['movie', 'cinema', 'theatre', 'netflix', 'spotify'],
'Utilities': ['electricity', 'water', 'internet', 'phone', 'utility'],
'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical'],
'Education': ['school', 'college', 'university', 'course', 'tuition']
};
return {
categorize: function(merchantName) {
const lowerMerchant = (merchantName || '').toLowerCase();
for (const category in CATEGORY_KEYWORDS) {
const keywords = CATEGORY_KEYWORDS[category];
for (let i = 0; i < keywords.length; i++) {
if (lowerMerchant.indexOf(keywords[i]) !== -1) {
return category;
}
}
}
return 'Miscellaneous';
}
};
}]);
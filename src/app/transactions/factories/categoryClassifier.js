(function() {
'use strict';
angular.module('creditCardApp').factory('categoryClassifier', function() {
const categoryRules = {
'Food & Dining': ['restaurant', 'cafe', 'starbucks', 'food', 'dining', 'whole foods', 'grocery'],
'Fuel': ['gas', 'shell', 'exxon', 'chevron', 'fuel', 'petrol'],
'Shopping': ['amazon', 'walmart', 'target', 'shopping', 'mall', 'store'],
'Travel': ['airline', 'hotel', 'flight', 'delta', 'united', 'marriott', 'travel'],
'Entertainment': ['netflix', 'spotify', 'cinema', 'movie', 'theater', 'entertainment'],
'Utilities': ['electric', 'water', 'gas company', 'utility', 'internet', 'phone'],
'Healthcare': ['pharmacy', 'cvs', 'walgreens', 'hospital', 'doctor', 'medical', 'health'],
'Education': ['university', 'school', 'coursera', 'udemy', 'education', 'tuition'],
'Miscellaneous': []
};
return {
categorize: function(transaction) {
const searchText = (transaction.merchant + ' ' + transaction.description).toLowerCase();
for (const category in categoryRules) {
if (categoryRules[category].some(function(keyword) {
return searchText.indexOf(keyword) !== -1;
})) {
return category;
}
}
return 'Miscellaneous';
}
};
});
})();
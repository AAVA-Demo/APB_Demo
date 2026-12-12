(function() {
    'use strict';
    angular.module('creditCardApp').factory('CategoryClassifier', [function() {
        const categories = {
            'Food & Dining': ['restaurant', 'cafe', 'starbucks', 'mcdonald', 'pizza', 'dining', 'food', 'olive garden'],
            'Fuel': ['shell', 'exxon', 'chevron', 'gas', 'fuel', 'petrol'],
            'Shopping': ['amazon', 'walmart', 'target', 'best buy', 'mall', 'shopping', 'store'],
            'Travel': ['airline', 'delta', 'united', 'hotel', 'airbnb', 'uber', 'lyft', 'travel'],
            'Entertainment': ['netflix', 'spotify', 'cinema', 'theater', 'entertainment', 'movie'],
            'Utilities': ['electric', 'water', 'gas bill', 'internet', 'phone', 'utility'],
            'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical', 'health'],
            'Education': ['university', 'school', 'course', 'tuition', 'education', 'books'],
            'Miscellaneous': []
        };
        function classifyTransaction(transaction) {
            if (transaction.category && transaction.category !== 'Miscellaneous') {
                return transaction;
            }
            const merchant = (transaction.merchant || '').toLowerCase();
            const description = (transaction.description || '').toLowerCase();
            for (const cat in categories) {
                if (categories[cat].some(keyword => merchant.includes(keyword) || description.includes(keyword))) {
                    transaction.category = cat;
                    return transaction;
                }
            }
            transaction.category = 'Miscellaneous';
            return transaction;
        }
        return {
            classifyTransactions: function(transactions) {
                return transactions.map(classifyTransaction);
            }
        };
    }]);
})();
(function() {
    'use strict';
    angular.module('creditCardApp').service('AnalyticsService', ['$http', '$q', 'API_CONFIG', 'CategoryClassifier', 'TransactionService', function($http, $q, API_CONFIG, CategoryClassifier, TransactionService) {
        const self = this;
        self.getSpendingAnalytics = function() {
            const deferred = $q.defer();
            TransactionService.getTransactions().then(function(transactions) {
                const categorized = CategoryClassifier.classifyTransactions(transactions);
                const analytics = {
                    categorySpending: calculateCategorySpending(categorized),
                    monthlyTrends: calculateMonthlyTrends(categorized),
                    cardWiseSpending: calculateCardWiseSpending(categorized)
                };
                deferred.resolve(analytics);
            }, function(error) {
                deferred.reject(error);
            });
            return deferred.promise;
        };
        function calculateCategorySpending(transactions) {
            const categoryMap = {};
            let total = 0;
            transactions.forEach(function(t) {
                if (!categoryMap[t.category]) {
                    categoryMap[t.category] = 0;
                }
                categoryMap[t.category] += t.amount;
                total += t.amount;
            });
            return Object.keys(categoryMap).map(function(cat) {
                return {
                    category: cat,
                    amount: categoryMap[cat],
                    percentage: total > 0 ? (categoryMap[cat] / total * 100).toFixed(2) : 0
                };
            });
        }
        function calculateMonthlyTrends(transactions) {
            const monthMap = {};
            transactions.forEach(function(t) {
                const date = new Date(t.date);
                const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
                if (!monthMap[monthKey]) {
                    monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
                }
                monthMap[monthKey].totalSpend += t.amount;
                if (!monthMap[monthKey].categoryBreakdown[t.category]) {
                    monthMap[monthKey].categoryBreakdown[t.category] = 0;
                }
                monthMap[monthKey].categoryBreakdown[t.category] += t.amount;
            });
            return Object.keys(monthMap).sort().map(function(key) {
                const breakdown = Object.keys(monthMap[key].categoryBreakdown).map(function(cat) {
                    return {category: cat, amount: monthMap[key].categoryBreakdown[cat]};
                });
                return {
                    month: monthMap[key].month,
                    totalSpend: monthMap[key].totalSpend,
                    categoryBreakdown: breakdown
                };
            });
        }
        function calculateCardWiseSpending(transactions) {
            const cardMap = {};
            transactions.forEach(function(t) {
                if (!cardMap[t.cardId]) {
                    cardMap[t.cardId] = {cardId: t.cardId, cardName: t.cardName, totalSpend: 0, categorySpending: {}};
                }
                cardMap[t.cardId].totalSpend += t.amount;
                if (!cardMap[t.cardId].categorySpending[t.category]) {
                    cardMap[t.cardId].categorySpending[t.category] = 0;
                }
                cardMap[t.cardId].categorySpending[t.category] += t.amount;
            });
            return Object.keys(cardMap).map(function(cardId) {
                const catSpending = Object.keys(cardMap[cardId].categorySpending).map(function(cat) {
                    return {category: cat, amount: cardMap[cardId].categorySpending[cat]};
                });
                return {
                    cardId: cardMap[cardId].cardId,
                    cardName: cardMap[cardId].cardName,
                    totalSpend: cardMap[cardId].totalSpend,
                    categorySpending: catSpending
                };
            });
        }
    }]);
})();
(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('analyticsService', ['$http', 'transactionDataFactory', 'creditCardService', '$q', function($http, transactionDataFactory, creditCardService, $q) {
      var self = this;
      var API_BASE = 'https://api.creditcard.demo';

      self.getSpendingAnalytics = function() {
        return $q.all([
          transactionDataFactory.fetchTransactions(),
          creditCardService.getCardDetails()
        ])
        .then(function(results) {
          var transactions = results[0];
          var cards = results[1];
          return $http.post(API_BASE + '/api/analytics/calculate', {transactions: transactions, cards: cards})
            .then(function(response) {
              return response.data;
            })
            .catch(function() {
              return self.calculateAnalytics(transactions, cards);
            });
        });
      };

      self.calculateAnalytics = function(transactions, cards) {
        var categorySpending = {};
        var monthlyTrend = {};
        var cardWiseSpend = {};
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        
        categories.forEach(function(cat) {
          categorySpending[cat] = {category: cat, amount: 0, percentage: 0, transactionCount: 0};
        });

        cards.forEach(function(card) {
          cardWiseSpend[card.cardId] = {cardId: card.cardId, cardName: card.cardType + ' ' + card.cardNumber, totalSpend: 0, categoryBreakdown: {}};
        });

        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (categorySpending[txn.category]) {
            categorySpending[txn.category].amount += txn.amount;
            categorySpending[txn.category].transactionCount++;
          }
          totalSpend += txn.amount;

          var monthKey = new Date(txn.transactionDate).toISOString().substr(0, 7);
          if (!monthlyTrend[monthKey]) {
            monthlyTrend[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyTrend[monthKey].totalSpend += txn.amount;
          if (!monthlyTrend[monthKey].categoryBreakdown[txn.category]) {
            monthlyTrend[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthlyTrend[monthKey].categoryBreakdown[txn.category] += txn.amount;

          if (cardWiseSpend[txn.cardId]) {
            cardWiseSpend[txn.cardId].totalSpend += txn.amount;
            if (!cardWiseSpend[txn.cardId].categoryBreakdown[txn.category]) {
              cardWiseSpend[txn.cardId].categoryBreakdown[txn.category] = 0;
            }
            cardWiseSpend[txn.cardId].categoryBreakdown[txn.category] += txn.amount;
          }
        });

        Object.keys(categorySpending).forEach(function(cat) {
          categorySpending[cat].percentage = totalSpend > 0 ? (categorySpending[cat].amount / totalSpend * 100).toFixed(2) : 0;
        });

        return {
          categorySpending: Object.values(categorySpending),
          monthlyTrend: Object.values(monthlyTrend).sort(function(a, b) { return a.month.localeCompare(b.month); }),
          cardWiseSpend: Object.values(cardWiseSpend)
        };
      };
    }]);
})();
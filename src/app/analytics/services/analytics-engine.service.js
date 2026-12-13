(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsEngine', ['TransactionDataService', 'CreditCardService', '$q', function(TransactionDataService, CreditCardService, $q) {
      var self = this;
      var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      
      self.getAnalyticsSummary = function(userId, timeRange) {
        var transactionsPromise = TransactionDataService.fetchTransactions(userId, timeRange.startDate, timeRange.endDate);
        var cardsPromise = CreditCardService.getCards(userId);
        
        return $q.all([transactionsPromise, cardsPromise]).then(function(results) {
          var transactions = results[0];
          var cards = results[1];
          
          var categorySpending = calculateCategorySpending(transactions);
          var monthlyTrends = calculateMonthlyTrends(transactions);
          var cardWiseSpending = calculateCardWiseSpending(transactions, cards);
          
          return {
            categorySpending: categorySpending,
            monthlyTrends: monthlyTrends,
            cardWiseSpending: cardWiseSpending,
            timeRange: timeRange
          };
        });
      };
      
      function calculateCategorySpending(transactions) {
        var categoryMap = {};
        var totalAmount = 0;
        
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = { category: cat, amount: 0, transactionCount: 0, percentage: 0 };
        });
        
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].amount += txn.amount;
            categoryMap[cat].transactionCount++;
            totalAmount += txn.amount;
          }
        });
        
        var result = [];
        CATEGORIES.forEach(function(cat) {
          var data = categoryMap[cat];
          data.percentage = totalAmount > 0 ? (data.amount / totalAmount * 100).toFixed(2) : 0;
          result.push(data);
        });
        
        return result.sort(function(a, b) { return b.amount - a.amount; });
      }
      
      function calculateMonthlyTrends(transactions) {
        var monthMap = {};
        
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
            CATEGORIES.forEach(function(cat) {
              monthMap[monthKey].categoryBreakdown[cat] = { category: cat, amount: 0, transactionCount: 0 };
            });
          }
          
          monthMap[monthKey].totalSpend += txn.amount;
          var cat = txn.category || 'Miscellaneous';
          if (monthMap[monthKey].categoryBreakdown[cat]) {
            monthMap[monthKey].categoryBreakdown[cat].amount += txn.amount;
            monthMap[monthKey].categoryBreakdown[cat].transactionCount++;
          }
        });
        
        var result = [];
        Object.keys(monthMap).sort().forEach(function(key) {
          var data = monthMap[key];
          data.categoryBreakdown = Object.values(data.categoryBreakdown);
          result.push(data);
        });
        
        return result;
      }
      
      function calculateCardWiseSpending(transactions, cards) {
        var cardMap = {};
        
        cards.forEach(function(card) {
          cardMap[card.cardId] = {
            cardId: card.cardId,
            cardNumber: card.cardNumber,
            cardType: card.cardType,
            totalSpend: 0,
            categoryBreakdown: {}
          };
          CATEGORIES.forEach(function(cat) {
            cardMap[card.cardId].categoryBreakdown[cat] = { category: cat, amount: 0, transactionCount: 0 };
          });
        });
        
        transactions.forEach(function(txn) {
          if (cardMap[txn.cardId]) {
            cardMap[txn.cardId].totalSpend += txn.amount;
            var cat = txn.category || 'Miscellaneous';
            if (cardMap[txn.cardId].categoryBreakdown[cat]) {
              cardMap[txn.cardId].categoryBreakdown[cat].amount += txn.amount;
              cardMap[txn.cardId].categoryBreakdown[cat].transactionCount++;
            }
          }
        });
        
        var result = [];
        Object.keys(cardMap).forEach(function(key) {
          var data = cardMap[key];
          data.categoryBreakdown = Object.values(data.categoryBreakdown);
          result.push(data);
        });
        
        return result.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
      }
    }]);
})();
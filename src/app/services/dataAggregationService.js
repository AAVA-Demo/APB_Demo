(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('dataAggregationService', [function() {
      var self = this;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var total = 0;
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalAmount: 0, percentage: 0, transactionCount: 0};
        });
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].totalAmount += txn.amount;
            categoryMap[cat].transactionCount++;
            total += txn.amount;
          }
        });
        var result = [];
        categories.forEach(function(cat) {
          if (categoryMap[cat].totalAmount > 0) {
            categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalAmount / total * 100).toFixed(2) : 0;
            result.push(categoryMap[cat]);
          }
        });
        return result;
      };
      self.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var key = date.getFullYear() + '-' + (date.getMonth() + 1);
          if (!monthMap[key]) {
            monthMap[key] = {
              month: date.toLocaleString('default', {month: 'short'}),
              year: date.getFullYear(),
              totalSpend: 0,
              transactions: []
            };
          }
          monthMap[key].totalSpend += txn.amount;
          monthMap[key].transactions.push(txn);
        });
        var result = [];
        Object.keys(monthMap).sort().forEach(function(key) {
          var monthData = monthMap[key];
          monthData.categoryBreakdown = self.aggregateByCategory(monthData.transactions);
          delete monthData.transactions;
          result.push(monthData);
        });
        return result;
      };
      self.aggregateByCard = function(transactions) {
        var cardMap = {};
        transactions.forEach(function(txn) {
          if (!cardMap[txn.cardId]) {
            cardMap[txn.cardId] = {
              cardId: txn.cardId,
              cardName: txn.cardName,
              totalSpend: 0,
              transactions: []
            };
          }
          cardMap[txn.cardId].totalSpend += txn.amount;
          cardMap[txn.cardId].transactions.push(txn);
        });
        var result = [];
        Object.keys(cardMap).forEach(function(cardId) {
          var cardData = cardMap[cardId];
          cardData.categoryBreakdown = self.aggregateByCategory(cardData.transactions);
          delete cardData.transactions;
          result.push(cardData);
        });
        return result;
      };
    }]);
})();
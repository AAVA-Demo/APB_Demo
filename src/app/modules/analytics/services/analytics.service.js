(function() {
  'use strict';
  angular.module('creditCard.analytics').factory('AnalyticsService', ['TransactionService', '$q', function(TransactionService, $q) {
    var cachedData = null;
    var cacheTimestamp = null;
    var cacheTTL = 60000;
    var service = {
      aggregateData: aggregateData
    };
    return service;
    function aggregateData(dateRange) {
      if (cachedData && cacheTimestamp && (Date.now() - cacheTimestamp < cacheTTL)) {
        return $q.resolve(cachedData);
      }
      return TransactionService.getTransactions(dateRange).then(function(transactions) {
        var categorySpend = {};
        var monthlyTrends = {};
        var cardWiseSpend = {};
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        categories.forEach(function(cat) {
          categorySpend[cat] = 0;
        });
        transactions.forEach(function(txn) {
          if (categorySpend.hasOwnProperty(txn.category)) {
            categorySpend[txn.category] += txn.amount;
          }
          var monthKey = txn.date.getFullYear() + '-' + String(txn.date.getMonth() + 1).padStart(2, '0');
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = 0;
          }
          monthlyTrends[monthKey] += txn.amount;
          if (!cardWiseSpend[txn.cardId]) {
            cardWiseSpend[txn.cardId] = 0;
          }
          cardWiseSpend[txn.cardId] += txn.amount;
        });
        var monthlyTrendsArray = Object.keys(monthlyTrends).map(function(month) {
          return { month: month, totalSpend: monthlyTrends[month] };
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        var result = {
          categorySpend: categorySpend,
          monthlyTrends: monthlyTrendsArray,
          cardWiseSpend: cardWiseSpend,
          totalTransactions: transactions.length
        };
        cachedData = result;
        cacheTimestamp = Date.now();
        return result;
      });
    }
  }]);
})();
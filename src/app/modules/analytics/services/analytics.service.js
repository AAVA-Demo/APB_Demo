(function() {
  'use strict';
  angular.module('app.analytics')
    .service('AnalyticsService', ['$q', 'TransactionDataService', 'CategoryFactory', function($q, TransactionDataService, CategoryFactory) {
      var vm = this;
      vm.getSpendingAnalytics = function(dateRange) {
        var deferred = $q.defer();
        TransactionDataService.getMockTransactionsForAnalytics(dateRange).then(function(transactions) {
          transactions.forEach(function(txn) {
            if (!txn.category) {
              txn.category = CategoryFactory.categorizeTransaction(txn);
            }
          });
          var analytics = {
            monthlyTrends: vm.calculateMonthlyTrends(transactions),
            cardWiseSpend: vm.calculateCardWiseSpend(transactions),
            categoryWiseSpend: vm.calculateCategoryWiseSpend(transactions),
            dateRange: dateRange
          };
          deferred.resolve(analytics);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      vm.calculateMonthlyTrends = function(transactions) {
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var key = date.getFullYear() + '-' + (date.getMonth() + 1);
          var monthName = date.toLocaleString('default', { month: 'short' }) + ' ' + date.getFullYear();
          if (!monthlyMap[key]) {
            monthlyMap[key] = { month: monthName, totalSpend: 0, year: date.getFullYear() };
          }
          monthlyMap[key].totalSpend += txn.amount;
        });
        var trends = [];
        for (var key in monthlyMap) {
          trends.push(monthlyMap[key]);
        }
        trends.sort(function(a, b) {
          return new Date(a.year, parseInt(a.month.split(' ')[0]) - 1) - new Date(b.year, parseInt(b.month.split(' ')[0]) - 1);
        });
        return trends;
      };
      vm.calculateCardWiseSpend = function(transactions) {
        var cardMap = {};
        transactions.forEach(function(txn) {
          if (!cardMap[txn.cardId]) {
            cardMap[txn.cardId] = { cardId: txn.cardId, cardName: txn.cardId, totalSpend: 0 };
          }
          cardMap[txn.cardId].totalSpend += txn.amount;
        });
        var cardSpend = [];
        for (var cardId in cardMap) {
          cardSpend.push(cardMap[cardId]);
        }
        return cardSpend;
      };
      vm.calculateCategoryWiseSpend = function(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = 0;
          }
          categoryMap[cat] += txn.amount;
          total += txn.amount;
        });
        var categorySpend = [];
        for (var cat in categoryMap) {
          categorySpend.push({
            category: cat,
            amount: categoryMap[cat],
            percentage: total > 0 ? (categoryMap[cat] / total * 100).toFixed(2) : 0
          });
        }
        categorySpend.sort(function(a, b) { return b.amount - a.amount; });
        return categorySpend;
      };
    }]);
})();
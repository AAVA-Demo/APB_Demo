(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', ['$q', 'AuthService', 'TransactionDataService', function($q, AuthService, TransactionDataService) {
      var self = this;
      self.getCardSpendAnalysis = function(cardId) {
        var deferred = $q.defer();
        AuthService.validateSession().then(function() {
          TransactionDataService.getTransactions().then(function(transactions) {
            var cardTransactions = transactions.filter(function(txn) {
              return txn.cardId === cardId;
            });
            var now = new Date();
            var currentMonth = now.getMonth();
            var currentYear = now.getFullYear();
            var lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
            var lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
            var currentMonthSpend = 0;
            var lastMonthSpend = 0;
            var yearToDateSpend = 0;
            var categoryMap = {};
            cardTransactions.forEach(function(txn) {
              var txnDate = new Date(txn.transactionDate);
              var txnMonth = txnDate.getMonth();
              var txnYear = txnDate.getFullYear();
              if (txnYear === currentYear && txnMonth === currentMonth) {
                currentMonthSpend += txn.amount;
              }
              if (txnYear === lastMonthYear && txnMonth === lastMonth) {
                lastMonthSpend += txn.amount;
              }
              if (txnYear === currentYear) {
                yearToDateSpend += txn.amount;
              }
              if (!categoryMap[txn.category]) {
                categoryMap[txn.category] = 0;
              }
              categoryMap[txn.category] += txn.amount;
            });
            var topCategories = Object.keys(categoryMap).map(function(key) {
              return {category: key, amount: categoryMap[key]};
            }).sort(function(a, b) {
              return b.amount - a.amount;
            }).slice(0, 5);
            var analysis = {
              cardId: cardId,
              currentMonthSpend: currentMonthSpend,
              lastMonthSpend: lastMonthSpend,
              yearToDateSpend: yearToDateSpend,
              topCategories: topCategories
            };
            deferred.resolve(analysis);
          }, function(error) {
            deferred.reject(error);
          });
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
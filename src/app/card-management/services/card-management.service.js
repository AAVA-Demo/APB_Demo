(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardManagementService', ['$q', 'CreditCardDataFactory', 'TransactionFactory', function($q, CreditCardDataFactory, TransactionFactory) {
      this.getUserCards = function(userId) {
        return CreditCardDataFactory.fetchUserCards(userId);
      };
      this.getCardSpendAnalysis = function(cardId) {
        var deferred = $q.defer();
        TransactionFactory.fetchCardTransactions(cardId).then(function(transactions) {
          var currentMonth = new Date().getMonth();
          var lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
          var currentMonthTxns = transactions.filter(function(txn) {
            return new Date(txn.transactionDate).getMonth() === currentMonth;
          });
          var lastMonthTxns = transactions.filter(function(txn) {
            return new Date(txn.transactionDate).getMonth() === lastMonth;
          });
          var currentMonthSpend = currentMonthTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var lastMonthSpend = lastMonthTxns.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
          var categoryCount = {};
          transactions.forEach(function(txn) {
            categoryCount[txn.category] = (categoryCount[txn.category] || 0) + 1;
          });
          var topCategory = Object.keys(categoryCount).reduce(function(a, b) {
            return categoryCount[a] > categoryCount[b] ? a : b;
          }, 'N/A');
          var summary = {
            cardId: cardId,
            currentMonthSpend: currentMonthSpend,
            lastMonthSpend: lastMonthSpend,
            transactionCount: transactions.length,
            topCategory: topCategory,
            transactions: transactions
          };
          deferred.resolve(summary);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
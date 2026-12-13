(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('SpendAnalysisService', ['TransactionFactory', '$q', function(TransactionFactory, $q) {
      const self = this;
      self.getCardSpending = function(cardId) {
        const deferred = $q.defer();
        TransactionFactory.query({cardId: cardId}).$promise.then(function(transactions) {
          let monthlySpend = 0;
          let transactionCount = transactions.length;
          let lastTransactionDate = null;
          const categoryMap = {};
          transactions.forEach(function(txn) {
            monthlySpend += txn.amount || 0;
            if (!lastTransactionDate || new Date(txn.date) > new Date(lastTransactionDate)) {
              lastTransactionDate = txn.date;
            }
            const cat = txn.category || 'Miscellaneous';
            categoryMap[cat] = (categoryMap[cat] || 0) + txn.amount;
          });
          let topCategory = 'None';
          let maxSpend = 0;
          for (let cat in categoryMap) {
            if (categoryMap[cat] > maxSpend) {
              maxSpend = categoryMap[cat];
              topCategory = cat;
            }
          }
          const summary = {
            cardId: cardId,
            monthlySpend: monthlySpend,
            transactionCount: transactionCount,
            lastTransactionDate: lastTransactionDate,
            topCategory: topCategory
          };
          deferred.resolve(summary);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
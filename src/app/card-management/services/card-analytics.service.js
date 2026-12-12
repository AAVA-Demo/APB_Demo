(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardAnalyticsService', ['TransactionApiFactory', '$q', function(TransactionApiFactory, $q) {
      this.getCardSpend = function(cardId) {
        const deferred = $q.defer();
        TransactionApiFactory.getTransactions(cardId).then(function(transactions) {
          const now = new Date();
          const currentMonth = now.getMonth();
          const currentYear = now.getFullYear();
          const monthlyTransactions = transactions.filter(function(t) {
            const txDate = new Date(t.date);
            return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
          });
          const monthlySpend = monthlyTransactions.reduce(function(sum, t) {
            return sum + t.amount;
          }, 0);
          const categoryMap = {};
          monthlyTransactions.forEach(function(t) {
            if (!categoryMap[t.category]) {
              categoryMap[t.category] = 0;
            }
            categoryMap[t.category] += t.amount;
          });
          const categoryBreakdown = Object.keys(categoryMap).map(function(cat) {
            return {
              category: cat,
              amount: categoryMap[cat]
            };
          });
          deferred.resolve({
            cardId: cardId,
            monthlySpend: monthlySpend,
            categoryBreakdown: categoryBreakdown
          });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
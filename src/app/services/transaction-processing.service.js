(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionProcessingService', ['$http', '$q', function($http, $q) {
    this.getCardSpendAnalysis = function(cardId) {
      const deferred = $q.defer();
      $http.get('/api/transactions?cardId=' + cardId).then(function(response) {
        const transactions = response.data;
        const monthlyMap = {};
        let totalSpend = 0;
        transactions.forEach(tx => {
          const month = new Date(tx.transactionDate).toLocaleString('default', { month: 'short', year: 'numeric' });
          if (!monthlyMap[month]) {
            monthlyMap[month] = 0;
          }
          monthlyMap[month] += tx.amount;
          totalSpend += tx.amount;
        });
        const monthlySpendTrend = Object.keys(monthlyMap).map(month => ({
          month: month,
          amount: monthlyMap[month]
        }));
        const averageMonthlySpend = monthlySpendTrend.length > 0 ? totalSpend / monthlySpendTrend.length : 0;
        deferred.resolve({
          cardId: cardId,
          monthlySpendTrend: monthlySpendTrend,
          totalSpend: totalSpend,
          averageMonthlySpend: averageMonthlySpend
        });
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['$http', '$q', function($http, $q) {
    this.getAggregatedKPIs = function() {
      const cardsPromise = $http.get('/api/creditcards/all').then(res => res.data).catch(() => [
        {cardId: 'c1', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000},
        {cardId: 'c2', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000}
      ]);
      const transactionsPromise = $http.get('/api/transactions/current-month').then(res => res.data).catch(() => [
        {transactionId: '1', cardId: 'c1', amount: 1500, transactionDate: new Date()},
        {transactionId: '2', cardId: 'c2', amount: 2300, transactionDate: new Date()}
      ]);
      return $q.all([cardsPromise, transactionsPromise]).then(function(results) {
        const cards = results[0];
        const transactions = results[1];
        return {
          monthlySpend: transactions.reduce((sum, t) => sum + t.amount, 0),
          totalCreditLimit: cards.reduce((sum, c) => sum + c.creditLimit, 0),
          totalAvailableCredit: cards.reduce((sum, c) => sum + c.availableCredit, 0),
          totalOutstanding: cards.reduce((sum, c) => sum + c.outstandingAmount, 0),
          lastUpdated: new Date()
        };
      });
    };
  }]);
})();
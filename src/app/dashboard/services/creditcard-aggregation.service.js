(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('CreditCardAggregationService', CreditCardAggregationService);
  CreditCardAggregationService.$inject = ['DashboardApiFactory', '$q'];
  function CreditCardAggregationService(DashboardApiFactory, $q) {
    var vm = this;
    vm.getKPIs = function() {
      var deferred = $q.defer();
      $q.all({
        cards: DashboardApiFactory.fetchAllCards(),
        transactions: DashboardApiFactory.fetchMonthlyTransactions()
      }).then(function(results) {
        var cards = results.cards;
        var transactions = results.transactions;
        var totalCreditLimit = 0;
        var totalAvailableCredit = 0;
        var totalOutstanding = 0;
        var monthlySpend = 0;
        cards.forEach(function(card) {
          totalCreditLimit += card.creditLimit;
          totalAvailableCredit += card.availableCredit;
          totalOutstanding += card.outstandingAmount;
        });
        transactions.forEach(function(txn) {
          monthlySpend += txn.amount;
        });
        var kpis = {
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          totalAvailableCredit: totalAvailableCredit,
          totalOutstanding: totalOutstanding,
          cardCount: cards.length,
          calculatedAt: new Date()
        };
        deferred.resolve(kpis);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }
})();
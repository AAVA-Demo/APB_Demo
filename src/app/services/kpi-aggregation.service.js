(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', ['CreditCardAPI', '$q', function(CreditCardAPI, $q) {
    this.getKPIData = function() {
      var deferred = $q.defer();
      $q.all({
        cards: CreditCardAPI.getAllCards(),
        transactions: CreditCardAPI.getTransactions()
      }).then(function(results) {
        var cards = results.cards;
        var transactions = results.transactions;
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var monthlySpend = transactions.filter(function(t) {
          var tDate = new Date(t.date);
          return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
        }).reduce(function(sum, t) { return sum + t.amount; }, 0);
        var totalCreditLimit = cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0);
        var availableCredit = cards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0);
        var outstandingAmount = cards.reduce(function(sum, c) { return sum + c.currentBalance; }, 0);
        deferred.resolve({
          monthlySpend: monthlySpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          cards: cards
        });
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();
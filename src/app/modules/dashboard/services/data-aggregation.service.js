(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('DataAggregationService', [function() {
    this.aggregatePortfolio = function(cardData) {
      return cardData.reduce(function(acc, card) {
        acc.totalCreditLimit += card.creditLimit;
        acc.totalOutstanding += card.outstandingAmount;
        acc.totalAvailableCredit += card.availableCredit;
        acc.totalMonthlySpend += card.monthlySpend;
        return acc;
      }, {totalCreditLimit: 0, totalOutstanding: 0, totalAvailableCredit: 0, totalMonthlySpend: 0});
    };
  }]);
})();
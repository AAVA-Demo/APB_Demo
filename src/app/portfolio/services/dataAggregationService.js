(function() {
  'use strict';
  angular.module('portfolio.module').service('dataAggregationService', DataAggregationService);
  DataAggregationService.$inject = [];
  function DataAggregationService() {
    var vm = this;
    vm.aggregatePortfolioMetrics = aggregatePortfolioMetrics;
    function aggregatePortfolioMetrics(cards) {
      var totalCreditLimit = 0;
      var totalAvailableCredit = 0;
      var totalOutstandingAmount = 0;
      angular.forEach(cards, function(card) {
        totalCreditLimit += card.creditLimit || 0;
        totalAvailableCredit += card.availableCredit || 0;
        totalOutstandingAmount += card.outstandingAmount || 0;
      });
      var overallUtilization = totalCreditLimit > 0 ? (totalOutstandingAmount / totalCreditLimit) * 100 : 0;
      return {
        totalCards: cards.length,
        totalCreditLimit: totalCreditLimit,
        totalAvailableCredit: totalAvailableCredit,
        totalOutstandingAmount: totalOutstandingAmount,
        overallUtilization: overallUtilization.toFixed(2),
        cards: cards
      };
    }
  }
})();
(function() {
  'use strict';
  angular.module('portfolio.module').service('portfolioManagementService', PortfolioManagementService);
  PortfolioManagementService.$inject = ['creditCardDataFactory', 'dataAggregationService', '$q'];
  function PortfolioManagementService(creditCardDataFactory, dataAggregationService, $q) {
    var vm = this;
    vm.loadPortfolio = loadPortfolio;
    function loadPortfolio() {
      return creditCardDataFactory.getCreditCards().then(function(cards) {
        var summary = dataAggregationService.aggregatePortfolioMetrics(cards);
        return summary;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();
(function() {
  'use strict';
  angular.module('dashboardModule').directive('portfolioSummary', ['creditCardService', function(creditCardService) {
    return {
      restrict: 'E',
      scope: {},
      template: '<div class="panel panel-default"><div class="panel-heading"><h4>Portfolio Summary</h4></div><div class="panel-body"><p ng-if="loading">Loading...</p><div ng-if="!loading"><p><strong>Total Cards:</strong> {{cards.length}}</p><p><strong>Utilization Rate:</strong> {{utilizationRate | number:2}}%</p></div></div></div>',
      link: function(scope) {
        scope.loading = true;
        creditCardService.getPortfolioData().then(function(data) {
          scope.cards = data.cards;
          scope.utilizationRate = data.utilizationRate;
          scope.loading = false;
        });
      }
    };
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['$scope', '$interval', 'CreditCardDataFactory', 'KPIAggregationService', function($scope, $interval, CreditCardDataFactory, KPIAggregationService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;

    function loadKPIs() {
      CreditCardDataFactory.getCards().then(function(cards) {
        vm.kpis = KPIAggregationService.calculateKPIs(cards);
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
      });
    }

    loadKPIs();
    var refreshInterval = $interval(loadKPIs, 60000);

    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();
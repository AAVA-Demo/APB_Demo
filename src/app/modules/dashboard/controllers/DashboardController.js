(function() {
  'use strict';
  angular.module('dashboard.module').controller('DashboardController', ['$scope', '$interval', 'CreditCardService', 'KpiCalculationFactory', function($scope, $interval, CreditCardService, KpiCalculationFactory) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    var userId = 'user123';
    var refreshInterval;
    function loadDashboard() {
      vm.loading = true;
      CreditCardService.fetchCreditCards(userId)
        .then(function(cards) {
          vm.kpiData = KpiCalculationFactory.calculateKPIs(cards);
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load credit card data';
          vm.loading = false;
        });
    }
    loadDashboard();
    refreshInterval = $interval(function() {
      CreditCardService.fetchCreditCards(userId)
        .then(function(cards) {
          vm.kpiData = KpiCalculationFactory.calculateKPIs(cards);
        });
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();
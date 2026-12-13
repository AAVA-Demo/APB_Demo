(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'CreditCardDataService', 'KPICalculationService', 'AuthFactory', DashboardController]);
  function DashboardController($scope, $interval, CreditCardDataService, KPICalculationService, AuthFactory) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.lastUpdated = null;
    var refreshInterval;
    vm.$onInit = function() {
      if (!AuthFactory.validateSession()) {
        vm.error = 'Session expired. Please login again.';
        vm.loading = false;
        return;
      }
      loadDashboard();
      refreshInterval = $interval(loadDashboard, 300000);
    };
    function loadDashboard() {
      vm.loading = true;
      vm.error = null;
      CreditCardDataService.getAllCards()
        .then(function(cards) {
          vm.kpis = KPICalculationService.calculateKPIs(cards);
          vm.lastUpdated = new Date();
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();
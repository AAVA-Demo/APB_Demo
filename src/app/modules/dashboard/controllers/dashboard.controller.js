(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', '$interval', 'CreditCardService', 'KPIAggregationService'];
  function DashboardController($scope, $interval, CreditCardService, KPIAggregationService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.refreshInterval = null;
    vm.init = init;
    vm.loadDashboard = loadDashboard;
    vm.init();
    function init() {
      vm.loadDashboard();
      vm.refreshInterval = $interval(function() {
        vm.loadDashboard();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (vm.refreshInterval) {
          $interval.cancel(vm.refreshInterval);
        }
      });
    }
    function loadDashboard() {
      vm.loading = true;
      vm.error = null;
      CreditCardService.getAllCards()
        .then(function(cards) {
          vm.kpis = KPIAggregationService.calculateKPIs(cards);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
  }
})();
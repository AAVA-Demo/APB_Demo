(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', 'CardDataFactory', 'KPIAggregationService', 'DataRefreshService'];
  function DashboardController($scope, CardDataFactory, KPIAggregationService, DataRefreshService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.lastRefreshed = null;
    activate();
    function activate() {
      loadDashboard();
      DataRefreshService.startPolling();
      $scope.$on('data.updated', function(event, cards) {
        vm.kpis = KPIAggregationService.calculateKPIs(cards);
        vm.lastRefreshed = new Date();
        $scope.$apply();
      });
      $scope.$on('$destroy', function() {
        DataRefreshService.stopPolling();
      });
    }
    function loadDashboard() {
      vm.loading = true;
      vm.error = null;
      CardDataFactory.getAllCards()
        .then(function(cards) {
          vm.kpis = KPIAggregationService.calculateKPIs(cards);
          vm.lastRefreshed = new Date();
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
  }
})();
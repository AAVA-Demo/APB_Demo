angular.module('dashboardModule').controller('DashboardController', ['$scope', 'CreditCardService', 'KPIAggregationService', 'DataRefreshService', function($scope, CreditCardService, KPIAggregationService, DataRefreshService) {
  var vm = this;
  vm.cards = [];
  vm.kpis = {};
  vm.loading = true;
  vm.error = null;
  function loadDashboardData() {
    vm.loading = true;
    CreditCardService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.kpis = KPIAggregationService.aggregateKPIs(cards);
      vm.loading = false;
      vm.error = null;
    }).catch(function(error) {
      vm.error = 'Failed to load dashboard data. Please try again.';
      vm.loading = false;
    });
  }
  vm.refreshData = function() {
    loadDashboardData();
  };
  loadDashboardData();
  DataRefreshService.startRefresh(loadDashboardData);
  $scope.$on('$destroy', function() {
    DataRefreshService.stopRefresh();
  });
}]);
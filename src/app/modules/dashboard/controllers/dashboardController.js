(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'creditCardService', 'transactionService', function($scope, $interval, creditCardService, transactionService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    function loadDashboard() {
      creditCardService.getPortfolioData().then(function(portfolio) {
        vm.kpis = portfolio.aggregatedKPIs;
        vm.utilizationRate = portfolio.utilizationRate;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    loadDashboard();
    var refreshInterval = $interval(loadDashboard, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) $interval.cancel(refreshInterval);
    });
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'KPIService', 'CreditCardFactory', function($scope, $interval, KPIService, CreditCardFactory) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    var refreshInterval;
    function loadKPIs() {
      vm.loading = true;
      CreditCardFactory.getCardsSummary().then(function(data) {
        vm.kpis = KPIService.calculateKPIs(data);
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    }
    loadKPIs();
    refreshInterval = $interval(function() {
      CreditCardFactory.clearCache();
      loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();
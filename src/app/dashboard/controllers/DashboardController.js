(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'AuthService', 'CreditCardService', 'KPIAggregationService', function($scope, $interval, AuthService, CreditCardService, KPIAggregationService) {
    var vm = this;
    vm.kpis = null;
    vm.loading = true;
    vm.error = null;
    function loadDashboard() {
      vm.loading = true;
      AuthService.validateSession().then(function(userId) {
        return CreditCardService.getAllCards(userId);
      }).then(function(cards) {
        vm.kpis = KPIAggregationService.calculateKPIs(cards);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadDashboard();
    var refreshInterval = $interval(loadDashboard, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();
(function() {
  'use strict';
  angular.module('app.ccDashboard').controller('CCDashboardController', ['DashboardService', 'CreditCardFactory', 'AuthService', '$interval', '$scope', function(DashboardService, CreditCardFactory, AuthService, $interval, $scope) {
    var vm = this;
    vm.dashboardKPI = {};
    vm.isLoading = true;
    vm.error = null;
    function loadDashboard() {
      AuthService.validateSession().then(function() {
        return CreditCardFactory.getAllCards();
      }).then(function(cardData) {
        vm.dashboardKPI = DashboardService.calculateKPIs(cardData);
        vm.isLoading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.isLoading = false;
      });
    }
    loadDashboard();
    var refreshInterval = $interval(loadDashboard, 30000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }]);
})();
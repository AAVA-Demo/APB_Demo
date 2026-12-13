(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('dashboardCtrl', ['authService', 'creditCardService', 'aggregationService', '$interval', '$scope', function(authService, creditCardService, aggregationService, $interval, $scope) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    let refreshInterval;
    function loadDashboard() {
      vm.loading = true;
      authService.getAuthToken().then(function(token) {
        return creditCardService.getCardsByUser('user-123');
      }).then(function(cards) {
        vm.kpis = aggregationService.computeKPIs(cards);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadDashboard();
    refreshInterval = $interval(loadDashboard, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();
(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'CreditCardService', 'AuthService', function($scope, $interval, CreditCardService, AuthService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    let refreshInterval;
    function init() {
      AuthService.validateSession().then(() => {
        loadKPIs();
        refreshInterval = $interval(loadKPIs, 30000);
      }).catch(err => {
        vm.error = 'Authentication failed';
        vm.loading = false;
      });
    }
    function loadKPIs() {
      vm.loading = true;
      CreditCardService.getKPIs().then(data => {
        vm.kpis = data;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load KPIs';
        vm.loading = false;
      });
    }
    $scope.$on('$destroy', () => {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    init();
  }]);
})();
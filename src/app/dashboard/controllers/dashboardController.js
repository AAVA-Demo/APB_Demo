(function() {
  'use strict';
  angular.module('dashboard').controller('DashboardController', ['creditCardDataService', 'authService', '$scope', '$interval', function(creditCardDataService, authService, $scope, $interval) {
    var vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    var refreshInterval;
    var loadKPIs = function() {
      authService.validateSession().then(function(token) {
        return creditCardDataService.getKPIs('user123');
      }).then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    loadKPIs();
    refreshInterval = $interval(function() {
      loadKPIs();
    }, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
  angular.module('dashboard').controller('DashboardController').$inject = ['creditCardDataService', 'authService', '$scope', '$interval'];
})();
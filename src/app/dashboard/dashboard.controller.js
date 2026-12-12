(function() {
  'use strict';
  angular.module('ccDashboardModule').controller('DashboardController', ['$scope', 'DashboardDataService', 'AuthFactory', function($scope, DashboardDataService, AuthFactory) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.kpiData = null;
    vm.init = function() {
      var token = AuthFactory.getToken();
      if (!token) {
        vm.error = 'Authentication required';
        vm.loading = false;
        return;
      }
      DashboardDataService.getAggregatedKPIs().then(function(data) {
        vm.kpiData = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();
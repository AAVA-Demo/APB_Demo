(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', 'kpiAggregationService', 'authService', function($scope, kpiAggregationService, authService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpis = {};
      vm.init = function() {
        authService.validateSession().then(function() {
          return kpiAggregationService.getKPIs();
        }).then(function(data) {
          vm.kpis = data;
          $scope.kpis = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard error:', error);
        });
      };
      vm.init();
    }]);
})();
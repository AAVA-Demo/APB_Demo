(function() {
  'use strict';
  angular.module('dashboard')
    .controller('DashboardController', ['$scope', 'DashboardService', function($scope, DashboardService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        DashboardService.getKPIs().then(function(data) {
          vm.kpis = data;
          $scope.kpis = data;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      };
      vm.init();
    }]);
})();
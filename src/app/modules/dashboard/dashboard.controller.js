(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'RefreshService', function($scope, CreditCardService, RefreshService) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.lastUpdated = null;
      vm.init = function() {
        vm.loadKPIs();
        RefreshService.startPolling(function(data) {
          vm.kpis = data;
          vm.lastUpdated = new Date();
          $scope.$apply();
        }, 30000);
      };
      vm.loadKPIs = function() {
        vm.loading = true;
        vm.error = null;
        CreditCardService.getKPIs()
          .then(function(data) {
            vm.kpis = data;
            vm.lastUpdated = new Date();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      };
      $scope.$on('$destroy', function() {
        RefreshService.stopPolling();
      });
      vm.init();
    }]);
})();
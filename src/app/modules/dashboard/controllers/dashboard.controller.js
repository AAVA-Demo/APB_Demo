(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'KPIService', 'CreditCardService', 'RefreshService', '$q', function($scope, KPIService, CreditCardService, RefreshService, $q) {
      var vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function loadDashboardData() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          KPIService.getKPIs(),
          CreditCardService.getCards()
        ]).then(function(results) {
          vm.kpis = results[0];
          vm.cards = results[1];
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard load error:', error);
        });
      }
      loadDashboardData();
      RefreshService.startRefresh(function(kpis, error) {
        if (kpis) {
          vm.kpis = kpis;
          $scope.$apply();
        }
      }, 60000);
      $scope.$on('$destroy', function() {
        RefreshService.stopRefresh();
      });
    }]);
})();
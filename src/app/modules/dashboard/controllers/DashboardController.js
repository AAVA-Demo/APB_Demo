(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'KPICalculator', 'DataRefreshService', function($scope, CreditCardService, KPICalculator, DataRefreshService) {
      var vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function loadDashboard() {
        vm.loading = true;
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPICalculator.computeKPIs(cards);
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.loading = false;
            vm.error = 'Failed to load dashboard data';
            console.error('Dashboard load error:', error);
          });
      }
      function handleDataUpdate(cards) {
        vm.cards = cards;
        vm.kpis = KPICalculator.computeKPIs(cards);
        $scope.$apply();
      }
      vm.refresh = function() {
        loadDashboard();
      };
      loadDashboard();
      DataRefreshService.startAutoRefresh(handleDataUpdate);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
    }]);
  DashboardController.$inject = ['$scope', 'CreditCardService', 'KPICalculator', 'DataRefreshService'];
})();
(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'CardService', 'KPIService', function($scope, $interval, CardService, KPIService) {
      var vm = this;
      vm.cards = [];
      vm.kpis = {};
      vm.loading = false;
      vm.error = null;

      function loadDashboard() {
        vm.loading = true;
        vm.error = null;
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.kpis = KPIService.calculateKPIs(cards);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
            console.error('Dashboard load error:', error);
          });
      }

      vm.refresh = function() {
        loadDashboard();
      };

      loadDashboard();

      var refreshInterval = $interval(function() {
        loadDashboard();
      }, 30000);

      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();
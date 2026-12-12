(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardKPIController', ['$scope', '$interval', 'CardDataService', 'KPICalculator', 'AuthenticationService', function($scope, $interval, CardDataService, KPICalculator, AuthenticationService) {
      var vm = this;
      vm.kpiMetrics = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function loadKPIDashboard() {
        AuthenticationService.validateSession().then(function() {
          return CardDataService.fetchAllCards();
        }).then(function(cards) {
          vm.cards = cards;
          vm.kpiMetrics = KPICalculator.computeKPIs(cards);
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load KPI dashboard';
          vm.loading = false;
          $scope.$apply();
        });
      }
      loadKPIDashboard();
      refreshInterval = $interval(function() {
        CardDataService.fetchAllCards().then(function(cards) {
          vm.cards = cards;
          vm.kpiMetrics = KPICalculator.computeKPIs(cards);
        });
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'authService', 'creditCardDataService', 'kpiCalculationService', function($scope, $interval, authService, creditCardDataService, kpiCalculationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function init() {
        authService.validateSession().then(function(session) {
          vm.userId = session.userId;
          loadDashboard();
          refreshInterval = $interval(loadDashboard, 30000);
        }).catch(function(error) {
          vm.error = 'Session validation failed';
          vm.loading = false;
        });
      }
      function loadDashboard() {
        creditCardDataService.getAllCardsSummary(vm.userId).then(function(cardSummaries) {
          vm.kpis = kpiCalculationService.calculateKPIs(cardSummaries);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      init();
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('dashboardController', ['$scope', '$interval', 'authService', 'creditCardDataService', 'kpiAggregationService', 'API_CONFIG',
      function($scope, $interval, authService, creditCardDataService, kpiAggregationService, API_CONFIG) {
        var vm = this;
        vm.kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        vm.loading = true;
        vm.error = null;
        var refreshInterval;
        init();
        function init() {
          authService.validateSession().then(function() {
            loadDashboardData();
            setupAutoRefresh();
          }).catch(function(err) {
            vm.error = 'Authentication failed';
            vm.loading = false;
          });
        }
        function loadDashboardData() {
          vm.loading = true;
          creditCardDataService.getCardsSummary().then(function(cardSummaries) {
            vm.kpis = kpiAggregationService.calculateKPIs(cardSummaries);
            vm.loading = false;
          }).catch(function(err) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
        }
        function setupAutoRefresh() {
          refreshInterval = $interval(function() {
            creditCardDataService.getCardsSummary().then(function(cardSummaries) {
              vm.kpis = kpiAggregationService.calculateKPIs(cardSummaries);
            });
          }, API_CONFIG.refreshInterval);
        }
        $scope.$on('$destroy', function() {
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
          }
        });
      }
    ]);
})();
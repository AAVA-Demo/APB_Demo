(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'creditCardService', 'authService', 'dashboardIntegrationService', 'API_CONFIG',
      function($scope, $interval, creditCardService, authService, dashboardIntegrationService, API_CONFIG) {
        var vm = this;
        vm.cards = [];
        vm.kpis = {};
        vm.loading = true;
        vm.error = null;
        var refreshInterval;
        function init() {
          authService.validateToken()
            .then(function() {
              return loadDashboardData();
            })
            .then(function() {
              setupAutoRefresh();
            })
            .catch(function(error) {
              vm.error = 'Authentication failed. Please login.';
              vm.loading = false;
            });
        }
        function loadDashboardData() {
          vm.loading = true;
          return creditCardService.getAllCards()
            .then(function(cards) {
              vm.cards = cards;
              vm.kpis = dashboardIntegrationService.calculateKPIs(cards);
              vm.loading = false;
              vm.error = null;
            })
            .catch(function(error) {
              vm.error = 'Failed to load dashboard data.';
              vm.loading = false;
            });
        }
        function setupAutoRefresh() {
          refreshInterval = $interval(function() {
            creditCardService.clearCache();
            loadDashboardData();
          }, API_CONFIG.refreshInterval);
        }
        vm.refresh = function() {
          creditCardService.clearCache();
          loadDashboardData();
        };
        $scope.$on('$destroy', function() {
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
          }
        });
        init();
      }
    ]);
})();
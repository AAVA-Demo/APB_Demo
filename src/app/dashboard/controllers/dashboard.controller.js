(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPICalculationService', 'CreditCardDataService', 'AuthService', function($scope, $interval, KPICalculationService, CreditCardDataService, AuthService) {
      var vm = this;
      vm.kpis = null;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      
      function loadDashboard() {
        vm.loading = true;
        vm.error = null;
        var userId = AuthService.getUserId();
        
        KPICalculationService.calculateKPIs(userId).then(function(kpis) {
          vm.kpis = kpis;
          return CreditCardDataService.getAllCards(userId);
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard load error:', error);
        });
      }
      
      function init() {
        loadDashboard();
        refreshInterval = $interval(function() {
          var userId = AuthService.getUserId();
          KPICalculationService.calculateKPIs(userId).then(function(kpis) {
            vm.kpis = kpis;
          }).catch(function(error) {
            console.error('KPI refresh error:', error);
          });
        }, 30000);
      }
      
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      
      init();
    }]);
})();
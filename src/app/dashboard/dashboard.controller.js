(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['$scope', '$interval', 'CreditCardDataService', 'KPIService', 'AuthService', function($scope, $interval, CreditCardDataService, KPIService, AuthService) {
      var vm = this;
      vm.kpiData = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function loadDashboard() {
        AuthService.validateSession().then(function() {
          return CreditCardDataService.getAllCards();
        }).then(function(cards) {
          vm.cards = cards;
          vm.kpiData = KPIService.calculateKPIs(cards);
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
          $scope.$apply();
        });
      }
      loadDashboard();
      refreshInterval = $interval(function() {
        CreditCardDataService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.kpiData = KPIService.calculateKPIs(cards);
        });
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();
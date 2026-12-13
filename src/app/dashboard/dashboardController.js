(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['$scope', 'KPIService', 'CreditCardDataService', 'AuthService', function($scope, KPIService, CreditCardDataService, AuthService) {
      const vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function init() {
        AuthService.authenticate().then(function(auth) {
          loadDashboard(auth.userId);
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadDashboard(userId) {
        CreditCardDataService.getAllCards(userId).then(function(cards) {
          vm.cards = cards;
          vm.kpis = KPIService.calculateKPIs(cards);
          $scope.kpis = vm.kpis;
          $scope.cards = vm.cards;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      vm.refresh = function() {
        vm.loading = true;
        AuthService.authenticate().then(function(auth) {
          loadDashboard(auth.userId);
        });
      };
      init();
    }]);
})();
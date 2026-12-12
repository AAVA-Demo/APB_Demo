(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', 'DashboardKpiService', 'AuthService'];
  function DashboardController($scope, DashboardKpiService, AuthService) {
    var vm = this;
    vm.kpis = {};
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      AuthService.validateToken().then(function() {
        return DashboardKpiService.getKPIs();
      }).then(function(data) {
        vm.kpis = {
          monthlySpend: data.monthlySpend,
          totalCreditLimit: data.totalCreditLimit,
          totalAvailableCredit: data.totalAvailableCredit,
          totalOutstanding: data.totalOutstanding
        };
        vm.cards = data.cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    }
  }
})();
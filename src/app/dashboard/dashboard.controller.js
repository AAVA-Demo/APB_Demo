(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['CreditCardDataService', 'KPICalculationService', 'AuthService', '$scope', '$interval'];
  function DashboardController(CreditCardDataService, KPICalculationService, AuthService, $scope, $interval) {
    var vm = this;
    vm.kpiData = {};
    vm.loading = true;
    vm.error = null;
    vm.refreshData = refreshData;
    init();
    function init() {
      AuthService.validateSession().then(function(token) {
        loadDashboardData();
        $interval(loadDashboardData, 60000);
      }).catch(function(err) {
        vm.error = 'Authentication failed';
        vm.loading = false;
      });
    }
    function loadDashboardData() {
      vm.loading = true;
      CreditCardDataService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.kpiData = KPICalculationService.calculateKPIs(cards);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    function refreshData() {
      loadDashboardData();
    }
  }
})();
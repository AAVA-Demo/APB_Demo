(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['$scope', 'creditCardDataService', 'transactionDataService', 'kpiCalculationFactory', function($scope, creditCardDataService, transactionDataService, kpiCalculationFactory) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpis = {};
      vm.cards = [];
      
      function init() {
        vm.loading = true;
        creditCardDataService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            return transactionDataService.getCurrentMonthTransactions();
          })
          .then(function(transactions) {
            vm.kpis = kpiCalculationFactory.calculateKPIs(vm.cards, transactions);
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
            $scope.$apply();
          });
      }
      
      init();
    }]);
})();
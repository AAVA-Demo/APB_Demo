(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'TransactionService', 'DataRefreshService', '$q', function($scope, CreditCardService, TransactionService, DataRefreshService, $q) {
      var vm = this;
      vm.kpi = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0,
        lastUpdated: null
      };
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function loadDashboardData() {
        vm.loading = true;
        $q.all([
          CreditCardService.getAllCards(),
          TransactionService.getMonthlyData()
        ]).then(function(results) {
          vm.cards = results[0];
          var monthlyData = results[1];
          vm.kpi.totalCreditLimit = vm.cards.reduce(function(sum, card) {
            return sum + (card.creditLimit || 0);
          }, 0);
          vm.kpi.availableCredit = vm.cards.reduce(function(sum, card) {
            return sum + (card.availableCredit || 0);
          }, 0);
          vm.kpi.outstandingAmount = vm.cards.reduce(function(sum, card) {
            return sum + (card.outstandingBalance || 0);
          }, 0);
          vm.kpi.monthlySpend = monthlyData.currentMonthSpend || 0;
          vm.kpi.lastUpdated = new Date();
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadDashboardData();
      DataRefreshService.startPolling(function(data) {
        loadDashboardData();
      }, 30000);
      $scope.$on('$destroy', function() {
        DataRefreshService.stopPolling();
      });
    }]);
})();
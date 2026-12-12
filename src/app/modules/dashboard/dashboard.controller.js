(function() {
  'use strict';
  angular.module('creditCardDashboard.module')
    .controller('DashboardController', ['$scope', '$q', 'CreditCardService', 'TransactionService', 'KPIModel', function($scope, $q, CreditCardService, TransactionService, KPIModel) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        $q.all([
          CreditCardService.getAggregatedKPIs(),
          TransactionService.getMonthlySpend()
        ]).then(function(results) {
          var cardKPIs = results[0];
          var monthlyData = results[1];
          vm.kpis = new KPIModel({
            monthlySpend: monthlyData.totalSpend || 0,
            totalCreditLimit: cardKPIs.totalCreditLimit,
            availableCredit: cardKPIs.availableCredit,
            outstandingAmount: cardKPIs.outstandingAmount,
            lastUpdated: new Date()
          });
          $scope.kpis = vm.kpis;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();
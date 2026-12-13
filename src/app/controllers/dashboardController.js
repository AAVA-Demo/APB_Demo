(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', '$q', 'creditCardService', 'transactionService', function($scope, $q, creditCardService, transactionService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    $scope.kpiData = {
      monthlySpend: 0,
      totalCreditLimit: 0,
      availableCredit: 0,
      outstandingAmount: 0
    };

    init();

    function init() {
      $q.all([
        creditCardService.getAllCards(),
        transactionService.getMonthlySpend()
      ])
      .then(results => {
        const cards = results[0];
        const monthlySpend = results[1];
        let totalLimit = 0;
        let totalOutstanding = 0;
        cards.forEach(card => {
          totalLimit += card.creditLimit || 0;
          totalOutstanding += card.outstandingBalance || 0;
        });
        $scope.kpiData.monthlySpend = monthlySpend;
        $scope.kpiData.totalCreditLimit = totalLimit;
        $scope.kpiData.outstandingAmount = totalOutstanding;
        $scope.kpiData.availableCredit = totalLimit - totalOutstanding;
        vm.loading = false;
      })
      .catch(error => {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        console.error('Dashboard error:', error);
      });
    }
  }]);
})();
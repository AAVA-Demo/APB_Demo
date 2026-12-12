(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$q', 'KPIAggregationService', 'CreditCardDataFactory', 'TransactionService', function($scope, $q, KPIAggregationService, CreditCardDataFactory, TransactionService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.kpis = {};
      vm.cards = [];
      vm.init = function() {
        const promises = {
          kpis: KPIAggregationService.getKPIs(),
          cards: CreditCardDataFactory.getCards(),
          monthlySpend: TransactionService.getMonthlySpend()
        };
        $q.all(promises)
          .then(function(results) {
            vm.kpis = results.kpis;
            vm.cards = results.cards;
            vm.kpis.monthlySpend = results.monthlySpend.total || 0;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard error:', error);
          });
      };
      vm.init();
    }]);
})();
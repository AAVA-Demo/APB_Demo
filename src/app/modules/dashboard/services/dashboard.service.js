(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('DashboardService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      this.calculateMonthlySpend = function(balances) {
        if (!balances || !Array.isArray(balances)) {
          return 0;
        }
        return balances.reduce(function(total, card) {
          return total + (card.monthlySpend || 0);
        }, 0);
      };
      this.getKPIData = function() {
        return CreditCardDataFactory.getCardBalances()
          .then(function(balances) {
            return {
              balances: balances,
              lastUpdated: new Date()
            };
          })
          .catch(function(error) {
            console.error('Error getting KPI data:', error);
            return $q.reject(error);
          });
      };
    }]);
})();
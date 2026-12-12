(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'DashboardApiService', 'CreditCardDataService', '$q', function($scope, DashboardApiService, CreditCardDataService, $q) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function init() {
        $q.all([
          DashboardApiService.getKPIs(),
          CreditCardDataService.getCards()
        ]).then(function(results) {
          var kpiData = results[0];
          var cardData = results[1];
          vm.kpis = {
            monthlySpend: kpiData.monthlySpend || calculateMonthlySpend(cardData),
            totalCreditLimit: kpiData.totalCreditLimit || calculateTotalCreditLimit(cardData),
            availableCredit: kpiData.availableCredit || calculateAvailableCredit(cardData),
            outstandingAmount: kpiData.outstandingAmount || calculateOutstandingAmount(cardData),
            lastUpdated: new Date()
          };
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          loadMockData();
        });
      }
      function calculateMonthlySpend(cards) {
        return cards.reduce(function(sum, card) {
          return sum + (card.monthlySpend || 0);
        }, 0);
      }
      function calculateTotalCreditLimit(cards) {
        return cards.reduce(function(sum, card) {
          return sum + (card.creditLimit || 0);
        }, 0);
      }
      function calculateAvailableCredit(cards) {
        return cards.reduce(function(sum, card) {
          return sum + (card.availableCredit || 0);
        }, 0);
      }
      function calculateOutstandingAmount(cards) {
        return cards.reduce(function(sum, card) {
          return sum + (card.outstandingBalance || 0);
        }, 0);
      }
      function loadMockData() {
        vm.kpis = {
          monthlySpend: 12450.75,
          totalCreditLimit: 150000,
          availableCredit: 98500,
          outstandingAmount: 51499.25,
          lastUpdated: new Date()
        };
      }
      init();
    }]);
})();
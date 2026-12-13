(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', 'DashboardService', 'KpiCalculationFactory', function($scope, DashboardService, KpiCalculationFactory) {
      var vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        vm.loadDashboard();
      };
      vm.loadDashboard = function() {
        vm.loading = true;
        vm.error = null;
        DashboardService.getCreditCards().then(function(data) {
          vm.cards = data;
          vm.kpis = KpiCalculationFactory.calculateKPIs(data);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          vm.cards = generateMockCards();
          vm.kpis = KpiCalculationFactory.calculateKPIs(vm.cards);
        });
      };
      vm.refreshDashboard = function() {
        vm.loadDashboard();
      };
      function generateMockCards() {
        return [
          {
            cardId: 'card1',
            cardName: 'Visa Platinum',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500
          },
          {
            cardId: 'card2',
            cardName: 'Mastercard Gold',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            creditLimit: 30000,
            currentBalance: 8000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 5200
          },
          {
            cardId: 'card3',
            cardName: 'Amex Blue',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 40000,
            currentBalance: 12000,
            availableCredit: 28000,
            outstandingAmount: 12000,
            monthlySpend: 6800
          }
        ];
      }
      vm.init();
    }]);
})();
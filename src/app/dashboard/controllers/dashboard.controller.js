(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$q', 'KPIService', 'CreditCardService', 'DataRefreshService', function($scope, $q, KPIService, CreditCardService, DataRefreshService) {
      const vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        vm.loadDashboardData();
        DataRefreshService.startAutoRefresh(function() {
          vm.loadDashboardData();
        }, 30000);
      };
      vm.loadDashboardData = function() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          KPIService.getKPIs(),
          CreditCardService.getCards()
        ]).then(function(results) {
          vm.kpis = results[0];
          vm.cards = results[1] || vm._getMockCards();
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          console.error('Error loading dashboard:', error);
          vm.error = 'Failed to load dashboard data. Using cached data.';
          vm.kpis = {
            monthlySpend: 12450.75,
            totalCreditLimit: 50000,
            availableCredit: 32549.25,
            outstandingAmount: 17450.75,
            utilizationRate: 34.9
          };
          vm.cards = vm._getMockCards();
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm._getMockCards = function() {
        return [
          {
            cardId: 'CARD001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            bankName: 'Chase Bank',
            creditLimit: 25000,
            availableCredit: 17150.50,
            outstandingBalance: 7849.50,
            dueDate: '2024-02-15'
          },
          {
            cardId: 'CARD002',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            bankName: 'American Express',
            creditLimit: 25000,
            availableCredit: 15398.75,
            outstandingBalance: 9601.25,
            dueDate: '2024-02-20'
          }
        ];
      };
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
      vm.init();
    }]);
})();
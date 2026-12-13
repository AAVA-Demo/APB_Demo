(function() {
  'use strict';
  angular.module('creditCard.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CacheService', function($scope, AnalyticsService, CacheService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.analyticsData = null;
    vm.selectedView = 'category';
    vm.mockTransactions = [
      { id: '1', cardId: 'c1', cardName: 'Visa Gold', amount: 150.50, category: 'Food & Dining', date: '2024-01-15', merchant: 'Restaurant A' },
      { id: '2', cardId: 'c1', cardName: 'Visa Gold', amount: 75.00, category: 'Fuel', date: '2024-01-20', merchant: 'Gas Station B' },
      { id: '3', cardId: 'c2', cardName: 'Mastercard Platinum', amount: 300.00, category: 'Shopping', date: '2024-01-25', merchant: 'Store C' },
      { id: '4', cardId: 'c1', cardName: 'Visa Gold', amount: 200.00, category: 'Travel', date: '2024-02-05', merchant: 'Airline D' },
      { id: '5', cardId: 'c2', cardName: 'Mastercard Platinum', amount: 50.00, category: 'Entertainment', date: '2024-02-10', merchant: 'Cinema E' },
      { id: '6', cardId: 'c1', cardName: 'Visa Gold', amount: 120.00, category: 'Utilities', date: '2024-02-15', merchant: 'Electric Co' },
      { id: '7', cardId: 'c2', cardName: 'Mastercard Platinum', amount: 90.00, category: 'Healthcare', date: '2024-03-01', merchant: 'Pharmacy F' },
      { id: '8', cardId: 'c1', cardName: 'Visa Gold', amount: 180.00, category: 'Education', date: '2024-03-10', merchant: 'Bookstore G' },
      { id: '9', cardId: 'c2', cardName: 'Mastercard Platinum', amount: 45.00, category: 'Miscellaneous', date: '2024-03-15', merchant: 'Other H' },
      { id: '10', cardId: 'c1', cardName: 'Visa Gold', amount: 220.00, category: 'Food & Dining', date: '2024-03-20', merchant: 'Restaurant I' }
    ];
    vm.init = function() {
      AnalyticsService.aggregateData(vm.mockTransactions).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.changeView = function(view) {
      vm.selectedView = view;
    };
    vm.formatCurrency = function(amount) {
      return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };
    vm.init();
  }]);
})();
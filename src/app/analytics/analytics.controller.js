(function() {
  'use strict';
  angular.module('creditcard.analytics').controller('AnalyticsController', ['$scope', 'TransactionService', 'CreditCardService', 'AnalyticsService', function($scope, TransactionService, CreditCardService, AnalyticsService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.categoryData = [];
    vm.trendData = [];
    vm.cardData = [];
    function init() {
      let cards = [];
      CreditCardService.getAllCards().then(function(c) {
        cards = c;
        return TransactionService.getAllTransactions();
      }).then(function(transactions) {
        vm.categoryData = AnalyticsService.processCategorySpend(transactions);
        vm.trendData = AnalyticsService.processMonthlyTrend(transactions);
        vm.cardData = AnalyticsService.processCardSpend(transactions, cards);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    init();
  }]);
})();
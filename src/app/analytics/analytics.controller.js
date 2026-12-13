(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'DataAggregatorFactory', 'CreditCardService', function($scope, AnalyticsService, DataAggregatorFactory, CreditCardService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = null;
      vm.trendData = null;
      vm.cardId = null;
      vm.cards = [];

      vm.init = function() {
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            return vm.loadAnalytics();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      };

      vm.loadAnalytics = function() {
        AnalyticsService.getSpendingData(vm.cardId, null, null)
          .then(function(transactions) {
            vm.categoryData = DataAggregatorFactory.aggregateByCategory(transactions);
            vm.trendData = DataAggregatorFactory.aggregateByMonth(transactions);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load spending data';
            vm.loading = false;
          });
      };

      vm.filterByCard = function() {
        vm.loading = true;
        vm.loadAnalytics();
      };

      vm.init();
    }]);
})();
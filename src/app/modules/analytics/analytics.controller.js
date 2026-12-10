(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', 'SpendingAnalyticsService', function($scope, SpendingAnalyticsService) {
      var vm = this;
      vm.analytics = {
        categorySpending: [],
        monthlyTrends: [],
        cardWiseSpending: [],
        categories: ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'],
        selectedPeriod: 'last12months',
        selectedCard: 'all'
      };
      vm.isLoading = true;
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        var filters = {
          period: vm.analytics.selectedPeriod,
          cardId: vm.analytics.selectedCard
        };
        SpendingAnalyticsService.getSpendingData(filters)
          .then(function(data) {
            vm.analytics.categorySpending = data.categorySpending;
            vm.analytics.monthlyTrends = data.monthlyTrends;
            vm.analytics.cardWiseSpending = data.cardWiseSpending;
            vm.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load analytics:', error);
            vm.isLoading = false;
          });
      };
      vm.loadAnalytics();
    }]);
})();
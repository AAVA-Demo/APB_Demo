(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CardDataFactory', function($scope, AnalyticsService, CardDataFactory) {
      const vm = this;
      vm.categorySpends = [];
      vm.monthlyTrends = [];
      vm.selectedCard = 'all';
      vm.selectedPeriod = '6M';
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.cards = [];
      vm.periodOptions = [
        { value: '1M', label: 'Last Month' },
        { value: '3M', label: 'Last 3 Months' },
        { value: '6M', label: 'Last 6 Months' },
        { value: '1Y', label: 'Last Year' }
      ];
      vm.loadCards = function() {
        CardDataFactory.fetchCards().then(function(cards) {
          vm.cards = cards;
        });
      };
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        AnalyticsService.getCategorySpends(vm.selectedCard, vm.selectedPeriod)
          .then(function(data) {
            vm.categorySpends = data.categorySpends;
            vm.monthlyTrends = data.monthlyTrends;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load analytics data. Please try again.';
            vm.isLoading = false;
            console.error('Analytics load error:', error);
          });
      };
      vm.onFilterChange = function() {
        AnalyticsService.invalidateCache();
        vm.loadAnalytics();
      };
      vm.refreshAnalytics = function() {
        AnalyticsService.invalidateCache();
        vm.loadAnalytics();
      };
      vm.loadCards();
      vm.loadAnalytics();
    }]);
})();
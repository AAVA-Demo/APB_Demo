(function() {
  'use strict';
  angular.module('trendAnalysisModule')
    .controller('TrendAnalysisController', ['$scope', 'TrendAnalysisService', 'TimeSeriesFactory', 'ComparativeAnalyticsService', 'AuthService', 'CreditCardDataService', function($scope, TrendAnalysisService, TimeSeriesFactory, ComparativeAnalyticsService, AuthService, CreditCardDataService) {
      const vm = this;
      vm.monthlyTrends = [];
      vm.selectedCardSummary = null;
      vm.cardComparisons = [];
      vm.loading = true;
      vm.error = null;
      vm.chartLabels = [];
      vm.chartData = [];
      vm.chartSeries = ['Monthly Spend'];
      function init() {
        AuthService.authenticate().then(function(auth) {
          loadTrends(auth.userId);
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadTrends(userId) {
        TrendAnalysisService.getTransactionHistory(userId, 12).then(function(transactions) {
          vm.monthlyTrends = TimeSeriesFactory.aggregateByMonth(transactions);
          $scope.monthlyTrends = vm.monthlyTrends;
          vm.chartLabels = vm.monthlyTrends.map(m => m.month);
          vm.chartData = [vm.monthlyTrends.map(m => m.totalSpend)];
          return CreditCardDataService.getAllCards(userId);
        }).then(function(cards) {
          const cardIds = cards.map(c => c.cardId);
          return ComparativeAnalyticsService.getCardComparison(cardIds);
        }).then(function(comparisons) {
          vm.cardComparisons = comparisons;
          $scope.cardComparisons = comparisons;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load trend data';
          vm.loading = false;
        });
      }
      vm.onCardSelect = function(cardId) {
        TrendAnalysisService.getCardSpendSummary(cardId).then(function(summary) {
          vm.selectedCardSummary = summary;
          $scope.selectedCardSummary = summary;
        });
      };
      init();
    }]);
})();
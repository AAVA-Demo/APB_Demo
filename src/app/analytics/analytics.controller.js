(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', 'CardManagementService', function($scope, $filter, AnalyticsService, CardManagementService) {
      const vm = this;
      vm.insights = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        from: null,
        to: null,
        cardId: null
      };
      vm.cards = [];
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.cardChartData = null;
      const loadInsights = function() {
        vm.loading = true;
        AnalyticsService.getSpendingInsights(vm.filters.cardId || vm.filters.from ? vm.filters : null)
          .then(function(insights) {
            vm.insights = insights;
            vm.loading = false;
            vm.error = null;
            buildCharts();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      const buildCharts = function() {
        if (!vm.insights) return;
        vm.categoryChartData = {
          labels: vm.insights.categoryBreakdown.map(c => c.category),
          datasets: [{
            data: vm.insights.categoryBreakdown.map(c => c.amount),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
        vm.monthlyChartData = {
          labels: vm.insights.monthlyTrend.map(m => m.month),
          datasets: [{
            label: 'Monthly Spend',
            data: vm.insights.monthlyTrend.map(m => m.amount),
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
        vm.cardChartData = {
          labels: vm.insights.cardWiseSpend.map(c => c.cardName),
          datasets: [{
            label: 'Card-wise Spend',
            data: vm.insights.cardWiseSpend.map(c => c.amount),
            backgroundColor: '#667eea'
          }]
        };
      };
      vm.applyFilters = function() {
        loadInsights();
      };
      vm.resetFilters = function() {
        vm.filters = { from: null, to: null, cardId: null };
        loadInsights();
      };
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
        });
      loadInsights();
    }]);
})();
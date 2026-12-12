(function() {
  'use strict';
  angular.module('spendingAnalytics').controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['$scope', 'AnalyticsService', 'AuthService'];
  function AnalyticsController($scope, AnalyticsService, AuthService) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.monthlyTrendChart = null;
    vm.categoryChart = null;
    vm.cardWiseChart = null;
    vm.dateRange = {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-31')
    };
    activate();
    function activate() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      AuthService.validateToken().then(function() {
        return AnalyticsService.getSpendingAnalytics(vm.dateRange);
      }).then(function(data) {
        vm.analyticsData = data;
        prepareCharts(data);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    }
    function prepareCharts(data) {
      vm.monthlyTrendChart = {
        labels: data.monthlyTrends.map(function(t) { return t.month; }),
        datasets: [{
          label: 'Monthly Spend',
          data: data.monthlyTrends.map(function(t) { return t.totalSpend; }),
          backgroundColor: 'rgba(54, 162, 235, 0.6)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        }]
      };
      vm.categoryChart = {
        labels: data.categoryBreakdown.map(function(c) { return c.category; }),
        datasets: [{
          label: 'Category Spending',
          data: data.categoryBreakdown.map(function(c) { return c.amount; }),
          backgroundColor: [
            'rgba(255, 99, 132, 0.6)',
            'rgba(54, 162, 235, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(255, 159, 64, 0.6)',
            'rgba(199, 199, 199, 0.6)',
            'rgba(83, 102, 255, 0.6)',
            'rgba(255, 99, 255, 0.6)'
          ]
        }]
      };
      vm.cardWiseChart = {
        labels: data.cardWiseSpend.map(function(c) { return c.cardName; }),
        datasets: [{
          label: 'Card-wise Spend',
          data: data.cardWiseSpend.map(function(c) { return c.totalSpend; }),
          backgroundColor: [
            'rgba(75, 192, 192, 0.6)',
            'rgba(153, 102, 255, 0.6)'
          ],
          borderColor: [
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)'
          ],
          borderWidth: 1
        }]
      };
    }
  }
})();
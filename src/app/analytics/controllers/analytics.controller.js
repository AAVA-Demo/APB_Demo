(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', AnalyticsController]);
  function AnalyticsController(AnalyticsService, $scope, $filter) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.categoryChartData = null;
    vm.monthlyChartData = null;
    vm.cardWiseChartData = null;
    activate();
    function activate() {
      AnalyticsService.getSpendingAnalytics(null, null).then(function(data) {
        vm.analyticsData = data;
        prepareChartData(data);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Unable to load analytics';
        vm.loading = false;
      });
    }
    function prepareChartData(data) {
      if (data.categorySpending) {
        vm.categoryChartData = {
          labels: data.categorySpending.map(function(item) { return item.category; }),
          datasets: [{
            data: data.categorySpending.map(function(item) { return item.amount; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
      }
      if (data.monthlyTrends) {
        vm.monthlyChartData = {
          labels: data.monthlyTrends.map(function(item) { return item.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: data.monthlyTrends.map(function(item) { return item.totalSpend; }),
            borderColor: '#36A2EB',
            fill: false
          }]
        };
      }
      if (data.cardWiseSpending) {
        vm.cardWiseChartData = {
          labels: data.cardWiseSpending.map(function(item) { return item.cardName; }),
          datasets: [{
            label: 'Card-wise Spend',
            data: data.cardWiseSpending.map(function(item) { return item.totalSpend; }),
            backgroundColor: '#4BC0C0'
          }]
        };
      }
    }
  }
  AnalyticsController.$inject = ['AnalyticsService', '$scope', '$filter'];
})();
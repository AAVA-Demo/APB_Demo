(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['TransactionDataFactory', 'CategorizationService', '$scope', '$filter'];
  function AnalyticsController(TransactionDataFactory, CategorizationService, $scope, $filter) {
    var vm = this;
    vm.categoryData = null;
    vm.trendData = null;
    vm.loading = false;
    vm.dateRange = {
      start: null,
      end: null
    };
    activate();
    function activate() {
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      vm.dateRange.start = startDate.toISOString().split('T')[0];
      vm.dateRange.end = endDate.toISOString().split('T')[0];
      loadAnalyticsData();
    }
    function loadAnalyticsData() {
      vm.loading = true;
      TransactionDataFactory.getAnalyticsData(vm.dateRange).then(function(data) {
        prepareChartData(data);
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    function prepareChartData(data) {
      var colorMap = CategorizationService.getCategoryColors();
      if (data.categorySpending) {
        vm.categoryData = {
          labels: data.categorySpending.map(function(c) { return c.category; }),
          values: data.categorySpending.map(function(c) { return c.totalSpend; }),
          colors: data.categorySpending.map(function(c) { return colorMap[c.category] || '#CCCCCC'; })
        };
      }
      if (data.monthlyTrends) {
        vm.trendData = {
          labels: data.monthlyTrends.map(function(m) { return m.month; }),
          values: data.monthlyTrends.map(function(m) { return m.totalSpend; })
        };
      }
    }
    vm.updateDateRange = function() {
      loadAnalyticsData();
    };
  }
})();
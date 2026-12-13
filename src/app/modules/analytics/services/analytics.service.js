(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsService', ['$q', 'DataAggregationService', 'TransactionDataService', function($q, DataAggregationService, TransactionDataService) {
      var self = this;
      self.getSpendingAnalytics = function(dateRange, categoryFilter) {
        var deferred = $q.defer();
        TransactionDataService.getTransactions(dateRange)
          .then(function(transactions) {
            var filteredTransactions = categoryFilter ? transactions.filter(function(t) { return t.category === categoryFilter; }) : transactions;
            var monthlyTrends = DataAggregationService.aggregateByMonth(filteredTransactions);
            var categoryBreakdown = DataAggregationService.aggregateByCategory(filteredTransactions);
            var monthlyTrendChartConfig = prepareMonthlyTrendChart(monthlyTrends);
            var categoryBreakdownChartConfig = prepareCategoryBreakdownChart(categoryBreakdown);
            deferred.resolve({
              monthlyTrends: monthlyTrends,
              categoryBreakdown: categoryBreakdown,
              dateRange: dateRange,
              monthlyTrendChartConfig: monthlyTrendChartConfig,
              categoryBreakdownChartConfig: categoryBreakdownChartConfig
            });
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      function prepareMonthlyTrendChart(monthlyTrends) {
        var labels = monthlyTrends.map(function(m) { return m.month; });
        var data = monthlyTrends.map(function(m) { return m.totalSpend; });
        return {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: 'Monthly Spend',
              data: data,
              borderColor: 'rgba(75, 192, 192, 1)',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) { return '$' + value; }
                }
              }]
            }
          }
        };
      }
      function prepareCategoryBreakdownChart(categoryBreakdown) {
        var labels = categoryBreakdown.map(function(c) { return c.category; });
        var data = categoryBreakdown.map(function(c) { return c.totalSpend; });
        return {
          type: 'pie',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: [
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(255, 206, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)',
                'rgba(153, 102, 255, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(199, 199, 199, 0.8)',
                'rgba(83, 102, 255, 0.8)',
                'rgba(255, 99, 255, 0.8)'
              ]
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        };
      }
    }]);
})();
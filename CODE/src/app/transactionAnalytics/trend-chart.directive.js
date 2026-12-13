(function() {
  'use strict';
  angular.module('app.transactionAnalytics').directive('trendChart', ['AnalyticsService', function(AnalyticsService) {
    return {
      restrict: 'E',
      scope: {
        analyticsData: '='
      },
      template: '<canvas id="txnTrendChart"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var chart = null;
        scope.$watch('analyticsData', function(newData) {
          if (newData && newData.monthlyTrends) {
            var monthlyData = {};
            newData.monthlyTrends.forEach(function(trend) {
              if (!monthlyData[trend.month]) {
                monthlyData[trend.month] = 0;
              }
              monthlyData[trend.month] += trend.amount;
            });
            var labels = Object.keys(monthlyData).sort();
            var data = labels.map(function(month) { return monthlyData[month]; });
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(canvas, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Trend',
                  data: data,
                  borderColor: '#FF6384',
                  backgroundColor: 'rgba(255, 99, 132, 0.2)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true } }]
                }
              }
            });
          }
        });
      }
    };
  }]);
})();
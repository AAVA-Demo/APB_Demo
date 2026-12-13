(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', ['VisualizationService', function(VisualizationService) {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="spendingChart"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            var monthlyData = {};
            newData.forEach(function(item) {
              if (item.monthlyTrend) {
                item.monthlyTrend.forEach(function(trend) {
                  if (!monthlyData[trend.month]) {
                    monthlyData[trend.month] = 0;
                  }
                  monthlyData[trend.month] += trend.amount;
                });
              }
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
                  label: 'Monthly Spending',
                  data: data,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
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
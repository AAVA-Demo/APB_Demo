(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('spendingChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{ chartId }}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            renderChart(newData);
          }
        });
        scope.$on('analyticsDataLoaded', function(event, data) {
          if (scope.chartType === 'category') {
            renderChart(data.categorySpend);
          } else if (scope.chartType === 'trend') {
            renderTrendChart(data.monthlyTrends);
          } else if (scope.chartType === 'card') {
            renderCardChart(data.cardWiseSpend);
          }
        });
        function renderChart(data) {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) {
            chart.destroy();
          }
          var labels = Object.keys(data);
          var values = Object.values(data);
          chart = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending by Category',
                data: values,
                backgroundColor: 'rgba(52, 152, 219, 0.6)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          });
        }
        function renderTrendChart(data) {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) {
            chart.destroy();
          }
          var labels = data.map(function(item) { return item.month; });
          var values = data.map(function(item) { return item.totalSpend; });
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spending Trend',
                data: values,
                backgroundColor: 'rgba(46, 204, 113, 0.2)',
                borderColor: 'rgba(46, 204, 113, 1)',
                borderWidth: 2,
                fill: true
              }]
            },
            options: {
              responsive: true,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          });
        }
        function renderCardChart(data) {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) {
            chart.destroy();
          }
          var labels = Object.keys(data);
          var values = Object.values(data);
          chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                label: 'Card-wise Spending',
                data: values,
                backgroundColor: [
                  'rgba(231, 76, 60, 0.6)',
                  'rgba(52, 152, 219, 0.6)',
                  'rgba(46, 204, 113, 0.6)',
                  'rgba(241, 196, 15, 0.6)',
                  'rgba(155, 89, 182, 0.6)'
                ]
              }]
            },
            options: {
              responsive: true
            }
          });
        }
      }
    };
  });
})();
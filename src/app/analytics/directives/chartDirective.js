(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', chartDirective);
  function chartDirective() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartTitle: '@'
      },
      template: '<div class="chart-container"><h4>{{chartTitle}}</h4><canvas id="{{chartId}}"></canvas></div>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('chartData', function(newData) {
          if (newData) {
            renderChart(newData, scope.chartType, scope.chartId);
          }
        });
        function renderChart(data, type, canvasId) {
          setTimeout(function() {
            var ctx = document.getElementById(canvasId);
            if (!ctx) return;
            var config = {};
            if (type === 'pie' && data.length) {
              config = {
                type: 'pie',
                data: {
                  labels: data.map(function(d) { return d.category; }),
                  datasets: [{
                    data: data.map(function(d) { return d.totalAmount; }),
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: { position: 'bottom' }
                }
              };
            } else if (type === 'line' && data.length) {
              config = {
                type: 'line',
                data: {
                  labels: data.map(function(d) { return d.month + ' ' + d.year; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data.map(function(d) { return d.totalSpend; }),
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  }
                }
              };
            }
            if (config.type) {
              new Chart(ctx, config);
            }
          }, 100);
        }
      }
    };
  }
})();
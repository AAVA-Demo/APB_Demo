(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartType: '=',
        data: '=',
        title: '='
      },
      template: '<div class="chart-container"><h3>{{title}}</h3><canvas id="{{chartId}}" width="400" height="300"></canvas></div>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        function renderChart() {
          if (!scope.data || scope.data.length === 0) return;
          $timeout(function() {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) {
              chart.destroy();
            }
            if (scope.chartType === 'pie') {
              var labels = scope.data.map(function(d) { return d.category; });
              var values = scope.data.map(function(d) { return d.totalAmount; });
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: values,
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            } else if (scope.chartType === 'line') {
              var labels = scope.data.map(function(d) { return d.month; });
              var values = scope.data.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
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
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              });
            }
          }, 100);
        }
        scope.$watch('data', function(newVal) {
          if (newVal) {
            renderChart();
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();
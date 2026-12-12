(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', ['$timeout', 'CategoryFactory', function($timeout, CategoryFactory) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData) {
              $timeout(function() {
                renderChart(newData);
              }, 100);
            }
          });
          function renderChart(data) {
            var canvas = document.getElementById(scope.chartId);
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chart) chart.destroy();
            if (scope.type === 'category') {
              var labels = data.map(function(d) { return d.category; });
              var values = data.map(function(d) { return d.amount; });
              var colors = data.map(function(d) { return CategoryFactory.getCategoryColor(d.category); });
              chart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: labels,
                  datasets: [{
                    data: values,
                    backgroundColor: colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: {position: 'right'}
                }
              });
            } else if (scope.type === 'trend') {
              var trendLabels = data.map(function(d) { return d.month; });
              var trendValues = data.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: trendLabels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: trendValues,
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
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
              });
            }
          }
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
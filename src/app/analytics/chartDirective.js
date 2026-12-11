(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-container"><h4>{{ chartTitle }}</h4><canvas id="{{ canvasId }}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            const canvas = element.find('canvas')[0];
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            let labels = [];
            let data = [];
            if (scope.chartType === 'line') {
              labels = scope.chartData.map(function(item) { return item.month; });
              data = scope.chartData.map(function(item) { return item.totalSpend; });
            } else if (scope.chartType === 'bar') {
              labels = scope.chartData.map(function(item) { return item.cardId; });
              data = scope.chartData.map(function(item) { return item.totalSpend; });
            } else if (scope.chartType === 'pie') {
              labels = scope.chartData.map(function(item) { return item.category; });
              data = scope.chartData.map(function(item) { return item.totalSpend; });
            }
            chart = new Chart(ctx, {
              type: scope.chartType === 'line' ? 'line' : scope.chartType === 'bar' ? 'bar' : 'pie',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spend',
                  data: data,
                  backgroundColor: scope.chartType === 'pie' ? [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                  ] : 'rgba(54, 162, 235, 0.6)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: scope.chartType !== 'pie' ? {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                } : {}
              }
            });
          }
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              setTimeout(renderChart, 100);
            }
          }, true);
          scope.$on('analyticsDataLoaded', function() {
            setTimeout(renderChart, 100);
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();
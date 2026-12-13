(function() {
  'use strict';
  angular.module('app.analytics')
  .directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        function renderChart() {
          if (!scope.data || scope.data.length === 0) return;
          $timeout(function() {
            const ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) chart.destroy();
            const labels = scope.data.map(d => d.category || d.cardName);
            const values = scope.data.map(d => d.amount);
            chart = new Chart(ctx, {
              type: scope.type || 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'bottom' }
              }
            });
          }, 100);
        }
        scope.$watch('data', function(newVal) {
          if (newVal) renderChart();
        });
        scope.$on('renderCharts', function() {
          renderChart();
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();
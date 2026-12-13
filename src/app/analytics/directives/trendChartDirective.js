(function() {
  'use strict';
  angular.module('app.analytics')
  .directive('trendChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'trend-' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        function renderChart() {
          if (!scope.data || scope.data.length === 0) return;
          $timeout(function() {
            const ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) chart.destroy();
            const labels = scope.data.map(d => d.month);
            const values = scope.data.map(d => d.totalSpend);
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: values,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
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
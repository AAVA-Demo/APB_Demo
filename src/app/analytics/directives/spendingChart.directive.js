(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('spendingChart', ['$timeout', spendingChart]);
  function spendingChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@',
        onDrillDown: '&'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: (scope, element) => {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        const renderChart = () => {
          if (!scope.data || scope.data.length === 0) return;
          $timeout(() => {
            const canvas = document.getElementById(scope.chartId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chart) chart.destroy();
            const labels = scope.data.map(d => d.category || d.month);
            const values = scope.data.map(d => d.totalAmount || d.totalSpend);
            const chartType = scope.type || 'bar';
            chart = new Chart(ctx, {
              type: chartType,
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending',
                  data: values,
                  backgroundColor: 'rgba(54, 162, 235, 0.6)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: (evt, items) => {
                  if (items.length > 0) {
                    const index = items[0]._index;
                    const selectedItem = scope.data[index];
                    scope.$apply(() => {
                      scope.onDrillDown({ item: selectedItem });
                    });
                  }
                },
                scales: {
                  yAxes: [{
                    ticks: { beginAtZero: true }
                  }]
                }
              }
            });
          }, 100);
        };
        scope.$watch('data', renderChart, true);
        scope.$on('$destroy', () => {
          if (chart) chart.destroy();
        });
      }
    };
  }
})();
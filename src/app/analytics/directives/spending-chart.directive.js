(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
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
          const renderChart = () => {
            if (!scope.data) return;
            const canvas = element.find('canvas')[0];
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chart) chart.destroy();
            if (scope.type === 'category') {
              const labels = scope.data.categoryBreakdown.map(c => c.category);
              const data = scope.data.categoryBreakdown.map(c => c.totalSpend);
              const colors = scope.data.categoryBreakdown.map(c => c.color);
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: { position: 'right' },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        const label = data.labels[tooltipItem.index];
                        const value = data.datasets[0].data[tooltipItem.index];
                        return label + ': ₹' + value.toLocaleString('en-IN');
                      }
                    }
                  }
                }
              });
            } else if (scope.type === 'trend') {
              const labels = scope.data.monthlyTrends.map(m => m.month);
              const data = scope.data.monthlyTrends.map(m => m.totalSpend);
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data,
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: {
                        callback: function(value) {
                          return '₹' + value.toLocaleString('en-IN');
                        }
                      }
                    }]
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem) {
                        return 'Spend: ₹' + tooltipItem.yLabel.toLocaleString('en-IN');
                      }
                    }
                  }
                }
              });
            }
          };
          scope.$watch('data', renderChart, true);
          scope.$on('analyticsDataReady', renderChart);
          scope.$on('$destroy', () => {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
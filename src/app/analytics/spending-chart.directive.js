(function() {
  'use strict';
  angular.module('analytics')
    .directive('spendingChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          let chart = null;
          scope.$watch('data', function(newData) {
            if (!newData) return;
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            if (scope.type === 'monthly') {
              const labels = newData.map(function(item) { return item.month; });
              const values = newData.map(function(item) { return item.totalSpend || item.amount; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
                    tension: 0.4
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true,
                        callback: function(value) {
                          return '₹' + value.toLocaleString();
                        }
                      }
                    }]
                  }
                }
              });
            } else if (scope.type === 'category') {
              const labels = newData.map(function(item) { return item.category; });
              const values = newData.map(function(item) { return item.amount; });
              chart = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Spending by Category',
                    data: values,
                    backgroundColor: [
                      '#007bff', '#28a745', '#ffc107', '#dc3545',
                      '#17a2b8', '#6c757d', '#e83e8c', '#fd7e14', '#20c997'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true,
                        callback: function(value) {
                          return '₹' + value.toLocaleString();
                        }
                      }
                    }]
                  }
                }
              });
            }
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    });
})();
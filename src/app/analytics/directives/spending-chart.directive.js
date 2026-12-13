(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<div><canvas id="{{chartId}}"></canvas></div>',
      link: function(scope, element) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        let chartInstance = null;
        scope.$watch('data', function(newData) {
          if (newData) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        }, true);
        function renderChart(data) {
          const canvas = document.getElementById(scope.chartId);
          if (!canvas) return;
          const ctx = canvas.getContext('2d');
          if (chartInstance) {
            chartInstance.destroy();
          }
          if (scope.type === 'category') {
            const labels = data.map(d => d.category);
            const amounts = data.map(d => d.amount);
            chartInstance = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending by Category',
                  data: amounts,
                  backgroundColor: 'rgba(102, 126, 234, 0.6)',
                  borderColor: 'rgba(102, 126, 234, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }
            });
          } else if (scope.type === 'monthly') {
            const labels = data.map(d => d.month);
            const amounts = data.map(d => d.totalSpend);
            chartInstance = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spending Trend',
                  data: amounts,
                  fill: false,
                  borderColor: 'rgba(118, 75, 162, 1)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }
            });
          } else if (scope.type === 'card') {
            const labels = data.map(d => d.cardName);
            const amounts = data.map(d => d.totalSpend);
            chartInstance = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Card-wise Spending',
                  data: amounts,
                  backgroundColor: [
                    'rgba(102, 126, 234, 0.6)',
                    'rgba(118, 75, 162, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            });
          }
        }
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }]);
})();
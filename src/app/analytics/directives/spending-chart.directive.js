angular.module('app.analytics').directive('spendingChart', ['$timeout', function($timeout) {
  return {
    restrict: 'A',
    scope: {
      chartType: '@',
      chartData: '='
    },
    link: function(scope, element) {
      let chartInstance = null;
      const renderChart = () => {
        if (chartInstance) chartInstance.destroy();
        const canvas = document.createElement('canvas');
        element.empty().append(canvas);
        const ctx = canvas.getContext('2d');
        if (scope.chartType === 'pie' && scope.chartData) {
          const labels = scope.chartData.map(d => d.category);
          const data = scope.chartData.map(d => d.totalSpend);
          chartInstance = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: data,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: { position: 'bottom' }
            }
          });
        } else if (scope.chartType === 'line' && scope.chartData) {
          const labels = scope.chartData.map(d => d.month);
          const data = scope.chartData.map(d => d.totalSpend);
          chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spend',
                data: data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                fill: true
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              scales: {
                yAxes: [{ ticks: { beginAtZero: true } }]
              }
            }
          });
        }
      };
      scope.$watch('chartData', (newVal) => {
        if (newVal) {
          $timeout(renderChart, 100);
        }
      });
    }
  };
}]);
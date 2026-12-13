(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('categoryChart', ['$timeout', categoryChart]);
  function categoryChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><canvas id="categoryChart"></canvas></div>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        });
        function renderChart(data) {
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          const labels = data.map(d => d.category);
          const values = data.map(d => d.totalAmount);
          const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
          chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: values,
                backgroundColor: colors.slice(0, data.length)
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              title: {
                display: true,
                text: 'Category-wise Spending'
              },
              legend: {
                position: 'bottom'
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, chartData) {
                    const label = chartData.labels[tooltipItem.index];
                    const value = chartData.datasets[0].data[tooltipItem.index];
                    return label + ': $' + value.toFixed(0);
                  }
                }
              }
            }
          });
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();
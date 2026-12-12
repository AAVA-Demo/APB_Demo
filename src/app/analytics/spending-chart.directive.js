angular.module('analytics')
  .directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartId: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        var chart = null;
        scope.$on('renderCategoryChart', function(event, data) {
          if (scope.chartType === 'category') {
            renderCategoryChart(data);
          }
        });
        scope.$on('renderTrendChart', function(event, data) {
          if (scope.chartType === 'trend') {
            renderTrendChart(data);
          }
        });
        function renderCategoryChart(data) {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) chart.destroy();
          var labels = Object.keys(data);
          var values = Object.values(data);
          chart = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending by Category',
                data: values,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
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
        }
        function renderTrendChart(data) {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) chart.destroy();
          var labels = data.map(function(d) { return d.month; });
          var values = data.map(function(d) { return d.spend; });
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spending Trend',
                data: values,
                fill: false,
                borderColor: 'rgba(75, 192, 192, 1)',
                tension: 0.1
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
        }
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
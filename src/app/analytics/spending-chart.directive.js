angular.module('creditCardApp').directive('spendingChart', ['CategoryFactory', function(CategoryFactory) {
  return {
    restrict: 'E',
    scope: {
      chartData: '=',
      chartType: '@'
    },
    template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
    link: function(scope, element, attrs) {
      scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
      var chart = null;

      function renderChart() {
        if (!scope.chartData || scope.chartData.length === 0) return;
        var canvas = element.find('canvas')[0];
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        if (chart) chart.destroy();

        if (scope.chartType === 'pie') {
          var labels = scope.chartData.map(function(d) { return d.category; });
          var data = scope.chartData.map(function(d) { return d.totalAmount; });
          var colors = scope.chartData.map(function(d) { return CategoryFactory.getCategoryMetadata(d.category).color; });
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
              legend: { position: 'bottom' }
            }
          });
        } else if (scope.chartType === 'line') {
          var labels = scope.chartData.map(function(d) { return d.month; });
          var data = scope.chartData.map(function(d) { return d.totalSpend; });
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: labels,
              datasets: [{
                label: 'Monthly Spend',
                data: data,
                borderColor: '#337ab7',
                backgroundColor: 'rgba(51, 122, 183, 0.1)',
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
        }
      }

      scope.$watch('chartData', function(newVal, oldVal) {
        if (newVal) {
          setTimeout(renderChart, 100);
        }
      }, true);

      scope.$on('$destroy', function() {
        if (chart) chart.destroy();
      });
    }
  };
}]);
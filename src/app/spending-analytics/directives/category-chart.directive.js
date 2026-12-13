(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('categoryChart', categoryChart);
  categoryChart.$inject = ['$timeout'];
  function categoryChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div class="chart-container"><canvas id="categoryChartCanvas"></canvas></div>',
      link: function(scope, element, attrs) {
        var chart = null;
        var canvas = element.find('canvas')[0];
        function renderChart() {
          if (chart) {
            chart.destroy();
          }
          if (!scope.data || !scope.data.length) return;
          var labels = scope.data.map(function(c) { return c.category; });
          var values = scope.data.map(function(c) { return c.totalSpend; });
          var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
          var ctx = canvas.getContext('2d');
          chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: labels,
              datasets: [{
                data: values,
                backgroundColor: colors
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: {
                position: 'bottom'
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index];
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': $' + value.toFixed(2);
                  }
                }
              }
            }
          });
        }
        scope.$watch('data', function(newVal) {
          if (newVal) {
            $timeout(renderChart, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();
(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categoryChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          onSelect: '&'
        },
        template: '<canvas id="categoryPieChart" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                renderChart(newData);
              }, 100);
            }
          });
          function renderChart(data) {
            var canvas = element.find('canvas')[0];
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            var labels = data.map(function(item) { return item.category; });
            var values = data.map(function(item) { return item.totalAmount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = labels[index];
                    scope.$apply(function() {
                      scope.onSelect({category: category});
                    });
                  }
                }
              }
            });
          }
        }
      };
    }]);
})();
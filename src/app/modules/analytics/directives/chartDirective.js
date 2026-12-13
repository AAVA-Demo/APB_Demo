(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          var ctx = element.find('canvas')[0].getContext('2d');
          function renderChart(data) {
            if (!data || data.length === 0) return;
            var labels = data.map(function(item) { return item.category; });
            var values = data.map(function(item) { return item.totalSpend; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors.slice(0, labels.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  position: 'bottom'
                },
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = labels[index];
                    console.log('Clicked category:', category);
                  }
                }
              }
            });
          }
          scope.$watch('data', function(newVal) {
            if (newVal) {
              $timeout(function() {
                renderChart(newVal);
              }, 100);
            }
          }, true);
        }
      };
    }]);
})();
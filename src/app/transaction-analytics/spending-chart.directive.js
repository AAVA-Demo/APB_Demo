(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onSegmentClick: '='
        },
        template: '<canvas id="spendingChart" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          }, true);
          
          function renderChart(data) {
            var labels = data.map(function(d) { return d.category; });
            var amounts = data.map(function(d) { return d.totalAmount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            
            if (chart) {
              chart.destroy();
            }
            
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: amounts,
                  backgroundColor: colors.slice(0, data.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = data[index].category;
                    if (scope.onSegmentClick) {
                      scope.$apply(function() {
                        scope.onSegmentClick(category);
                      });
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
    }]);
(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          onCategoryClick: '='
        },
        template: '<div class="chart-container"><canvas id="categoryChart"></canvas></div>',
        link: function(scope, element) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              var labels = newData.map(function(d) { return d.category; });
              var data = newData.map(function(d) { return d.totalSpend; });
              var backgroundColors = [
                '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
              ];
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: backgroundColors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  onClick: function(evt, item) {
                    if (item.length > 0 && scope.onCategoryClick) {
                      var index = item[0]._index;
                      var category = labels[index];
                      scope.$apply(function() {
                        scope.onCategoryClick(category);
                      });
                    }
                  }
                }
              });
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();
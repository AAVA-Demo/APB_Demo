(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('categoryChartDirective', ['$timeout', 'SPENDING_CATEGORIES', function($timeout, SPENDING_CATEGORIES) {
      return {
        restrict: 'E',
        scope: {
          categoryData: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'category-chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('categoryData', function(newVal) {
            if (newVal && newVal.length > 0) {
              $timeout(function() {
                var ctx = document.getElementById(scope.chartId);
                if (ctx) {
                  if (chart) {
                    chart.destroy();
                  }
                  var labels = newVal.map(function(item) { return item.category; });
                  var data = newVal.map(function(item) { return item.totalAmount; });
                  var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
                  chart = new Chart(ctx, {
                    type: 'pie',
                    data: {
                      labels: labels,
                      datasets: [{
                        data: data,
                        backgroundColor: colors.slice(0, data.length)
                      }]
                    },
                    options: {
                      responsive: true,
                      maintainAspectRatio: true,
                      onClick: function(event, elements) {
                        if (elements.length > 0) {
                          var index = elements[0]._index;
                          var category = labels[index];
                          scope.$apply(function() {
                            scope.onCategoryClick({category: category});
                          });
                        }
                      }
                    }
                  });
                }
              }, 100);
            }
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();
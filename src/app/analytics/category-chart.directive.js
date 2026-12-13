(function() {
  'use strict';
  angular.module('creditCardApp').directive('categoryChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        categoryData: '=',
        onCategoryClick: '&'
      },
      template: '<div><h4>Category-wise Spending</h4><canvas id="categoryChart" width="400" height="400"></canvas></div>',
      link: function(scope, element) {
        var chart = null;
        scope.$watch('categoryData', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.category; });
              var data = newData.map(function(d) { return d.totalAmount; });
              var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                  onClick: function(evt, item) {
                    if (item.length > 0) {
                      var index = item[0]._index;
                      var category = labels[index];
                      scope.$apply(function() {
                        scope.onCategoryClick({category: category});
                      });
                    }
                  }
                }
              });
            }, 100);
          }
        });
      }
    };
  }]);
})();
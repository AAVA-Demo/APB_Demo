(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryPieChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onCategoryClick: '&'
        },
        template: '<div class="chart-container"><canvas id="categoryPieChart"></canvas></div>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.categories) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = [];
            var amounts = [];
            var colors = [];
            newData.categories.forEach(function(cat) {
              if (cat.totalAmount > 0) {
                labels.push(cat.categoryName);
                amounts.push(cat.totalAmount);
                colors.push(cat.color);
              }
            });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: amounts,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var categoryId = newData.categories[index].categoryId;
                    scope.onCategoryClick({ categoryId: categoryId });
                    scope.$apply();
                  }
                }
              }
            });
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
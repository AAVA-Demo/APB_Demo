(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('cardWiseChart', ['ChartConfigFactory', function(ChartConfigFactory) {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Card-wise Spending Analysis</h4>' +
                  '  <canvas id="cardChart" class="chart chart-bar" ' +
                  '          chart-data="data" chart-labels="labels" chart-series="series" ' +
                  '          chart-options="options" chart-colors="colors"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.labels = [];
          scope.series = [];
          scope.data = [];
          scope.colors = ChartConfigFactory.getBarColors();
          scope.options = ChartConfigFactory.getBarOptions();
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              scope.labels = newData.map(function(item) { return item.cardName; });
              const categories = ['Food & Dining', 'Shopping', 'Travel', 'Fuel', 'Entertainment'];
              scope.series = categories;
              scope.data = categories.map(function(category) {
                return newData.map(function(card) {
                  const catData = card.categoryBreakdown.find(function(c) { return c.category === category; });
                  return catData ? catData.amount : 0;
                });
              });
            }
          }, true);
        }
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', ['AnalyticsService', 'SPENDING_CATEGORIES', function(AnalyticsService, SPENDING_CATEGORIES) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="spendingChart" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart;
          scope.$watch('data', function(newData) {
            if (newData && newData.categorySpending) {
              var labels = [];
              var amounts = [];
              var colors = [];
              newData.categorySpending.forEach(function(cat) {
                var categoryInfo = SPENDING_CATEGORIES.find(function(c) { return c.key === cat.category; });
                labels.push(categoryInfo ? categoryInfo.label : cat.category);
                amounts.push(cat.amount.toFixed(2));
                colors.push(categoryInfo ? categoryInfo.color : '#CCCCCC');
              });
              if (chart) {
                chart.destroy();
              }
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
                  legend: {
                    position: 'bottom'
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        var label = data.labels[tooltipItem.index] || '';
                        var value = data.datasets[0].data[tooltipItem.index];
                        return label + ': ₹' + parseFloat(value).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
                      }
                    }
                  }
                }
              });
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
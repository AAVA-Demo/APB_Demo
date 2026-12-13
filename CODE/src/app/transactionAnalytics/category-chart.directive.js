(function() {
  'use strict';
  angular.module('app.transactionAnalytics').directive('categoryChart', ['AnalyticsService', function(AnalyticsService) {
    return {
      restrict: 'E',
      scope: {
        analyticsData: '=',
        onDrillDown: '&'
      },
      template: '<canvas id="txnCategoryChart"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var chart = null;
        scope.$watch('analyticsData', function(newData) {
          if (newData && newData.categoryBreakdown) {
            var labels = newData.categoryBreakdown.map(function(item) { return item.category; });
            var data = newData.categoryBreakdown.map(function(item) { return item.totalAmount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(canvas, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending by Category',
                  data: data,
                  backgroundColor: colors.slice(0, data.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true } }]
                },
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = labels[index];
                    scope.$apply(function() {
                      scope.onDrillDown({ category: category });
                    });
                  }
                }
              }
            });
          }
        });
      }
    };
  }]);
})();
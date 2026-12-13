(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
      link: function(scope, element) {
        var chartInstance = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.categoryBreakdown) {
            $timeout(function() {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chartInstance) {
                chartInstance.destroy();
              }
              var labels = newData.categoryBreakdown.map(function(item) { return item.category; });
              var values = newData.categoryBreakdown.map(function(item) { return item.amount; });
              var chartType = scope.type || 'bar';
              chartInstance = new Chart(ctx, {
                type: chartType,
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Spending by Category (USD)',
                    data: values,
                    backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'],
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: { display: chartType === 'pie' || chartType === 'doughnut' }
                  },
                  scales: chartType === 'bar' ? {
                    y: { beginAtZero: true }
                  } : {}
                }
              });
            }, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }]);
})();
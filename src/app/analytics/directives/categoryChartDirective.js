(function() {
  'use strict';
  angular.module('analytics')
    .directive('categoryChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.category; });
              var values = newData.map(function(d) { return d.totalSpend; });
              var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                  plugins: {
                    legend: { position: 'right' },
                    title: { display: true, text: 'Category-wise Spending' }
                  }
                }
              });
            }
          });
        }
      };
    });
})();
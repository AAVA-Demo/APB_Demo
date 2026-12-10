(function() {
  'use strict';
  angular.module('creditcard.analytics').directive('categoryChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (!newData || newData.length === 0) return;
          const ctx = element.find('canvas')[0].getContext('2d');
          if (chart) chart.destroy();
          chart = new Chart(ctx, {
            type: 'pie',
            data: {
              labels: newData.map(d => d.category),
              datasets: [{
                data: newData.map(d => d.totalAmount),
                backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              title: {display: true, text: 'Category-wise Spending'},
              legend: {position: 'bottom'}
            }
          });
        });
      }
    };
  }]);
})();
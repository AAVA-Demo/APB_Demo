(function() {
  'use strict';
  angular.module('app.analytics').directive('categorySpendChart', [function() {
    return {
      restrict: 'E',
      scope: { categoryData: '<', onSelect: '&' },
      template: '<div class="chart-container"><canvas id="categoryChart"></canvas></div>',
      link: function(scope, element, attrs) {
        let chart = null;
        const canvas = element.find('canvas')[0];
        const ctx = canvas.getContext('2d');
        scope.$watch('categoryData', function(newData) {
          if (newData && newData.length > 0) {
            if (chart) chart.destroy();
            const labels = newData.map(c => c.category);
            const data = newData.map(c => c.totalAmount);
            const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    const index = item[0]._index;
                    scope.$apply(function() {
                      scope.onSelect({ category: newData[index] });
                    });
                  }
                },
                legend: { position: 'bottom' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      const label = data.labels[tooltipItem.index];
                      const value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();
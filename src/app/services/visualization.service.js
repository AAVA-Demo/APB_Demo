(function() {
  'use strict';
  angular.module('creditCardApp').service('VisualizationService', ['TransactionDataFactory', function(TransactionDataFactory) {
    this.prepareChartData = function(aggregatedData) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const data = categories.map(cat => {
        const catData = aggregatedData.find(d => d.category === cat);
        return catData ? catData.totalAmount : 0;
      });
      return {
        labels: categories,
        datasets: [{
          data: data,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
        }]
      };
    };
  }]);
})();
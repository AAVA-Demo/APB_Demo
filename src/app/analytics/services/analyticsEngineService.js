(function() {
  'use strict';
  angular.module('analytics.module')
    .service('analyticsEngineService', ['dashboardIntegrationService', '$http', '$q', function(dashboardIntegrationService, $http, $q) {
      this.calculateTrends = function(transactions) {
        const monthlyData = {};
        transactions.forEach(txn => {
          const month = new Date(txn.date).toISOString().slice(0, 7);
          if (!monthlyData[month]) {
            monthlyData[month] = { totalSpend: 0, categorySpend: {} };
          }
          monthlyData[month].totalSpend += txn.amount;
          const category = txn.category || 'Miscellaneous';
          if (!monthlyData[month].categorySpend[category]) {
            monthlyData[month].categorySpend[category] = 0;
          }
          monthlyData[month].categorySpend[category] += txn.amount;
        });
        const trends = Object.keys(monthlyData).sort().map(month => ({
          month: month,
          totalSpend: monthlyData[month].totalSpend,
          categorySpend: monthlyData[month].categorySpend
        }));
        return $http.post('/api/analytics/calculate', { transactions: transactions })
          .then(response => trends)
          .catch(() => trends);
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsDataService', ['$http', '$q', 'SpendingData', function($http, $q, SpendingData) {
    var service = this;
    var mockAnalytics = {
      userId: 'U001',
      dateRange: {start: '2023-01-01', end: '2023-12-31'},
      monthlyTrends: [
        {month: '2023-01', totalSpend: 38000, categoryBreakdown: {'Food & Dining': 12000, 'Fuel': 5000, 'Shopping': 10000, 'Travel': 5000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-02', totalSpend: 35000, categoryBreakdown: {'Food & Dining': 11000, 'Fuel': 4500, 'Shopping': 9000, 'Travel': 4500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-03', totalSpend: 42000, categoryBreakdown: {'Food & Dining': 13000, 'Fuel': 6000, 'Shopping': 11000, 'Travel': 6000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-04', totalSpend: 40000, categoryBreakdown: {'Food & Dining': 12500, 'Fuel': 5500, 'Shopping': 10500, 'Travel': 5500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-05', totalSpend: 45000, categoryBreakdown: {'Food & Dining': 14000, 'Fuel': 6500, 'Shopping': 12000, 'Travel': 6500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-06', totalSpend: 43000, categoryBreakdown: {'Food & Dining': 13500, 'Fuel': 6000, 'Shopping': 11500, 'Travel': 6000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-07', totalSpend: 47000, categoryBreakdown: {'Food & Dining': 15000, 'Fuel': 7000, 'Shopping': 13000, 'Travel': 6000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-08', totalSpend: 44000, categoryBreakdown: {'Food & Dining': 14000, 'Fuel': 6500, 'Shopping': 11500, 'Travel': 6000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-09', totalSpend: 41000, categoryBreakdown: {'Food & Dining': 13000, 'Fuel': 6000, 'Shopping': 10000, 'Travel': 6000, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-10', totalSpend: 46000, categoryBreakdown: {'Food & Dining': 14500, 'Fuel': 6500, 'Shopping': 12500, 'Travel': 6500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-11', totalSpend: 48000, categoryBreakdown: {'Food & Dining': 15000, 'Fuel': 7000, 'Shopping': 13500, 'Travel': 6500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}},
        {month: '2023-12', totalSpend: 50000, categoryBreakdown: {'Food & Dining': 16000, 'Fuel': 7500, 'Shopping': 14000, 'Travel': 6500, 'Entertainment': 2000, 'Utilities': 2000, 'Healthcare': 1000, 'Education': 500, 'Miscellaneous': 500}}
      ],
      overallCategoryBreakdown: {'Food & Dining': 164500, 'Fuel': 74500, 'Shopping': 139000, 'Travel': 71000, 'Entertainment': 24000, 'Utilities': 24000, 'Healthcare': 12000, 'Education': 6000, 'Miscellaneous': 6000}
    };
    service.getSpendingAnalytics = function(months) {
      var deferred = $q.defer();
      setTimeout(function() {
        try {
          var result = angular.copy(mockAnalytics);
          result.monthlyTrends = result.monthlyTrends.map(function(trend) {
            return new SpendingData(trend);
          });
          deferred.resolve(result);
        } catch (error) {
          deferred.reject(error);
        }
      }, 500);
      return deferred.promise;
    };
  }]);
})();
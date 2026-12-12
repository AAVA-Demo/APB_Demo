(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('TrendCalculationFactory', [function() {
      return {
        calculateAverage: function(trends) {
          if (!trends || trends.length === 0) return 0;
          const sum = trends.reduce(function(acc, trend) {
            return acc + trend.totalSpend;
          }, 0);
          return sum / trends.length;
        },
        calculateGrowth: function(trends) {
          if (!trends || trends.length < 2) return 0;
          const first = trends[0].totalSpend;
          const last = trends[trends.length - 1].totalSpend;
          return ((last - first) / first) * 100;
        },
        findHighestSpendMonth: function(trends) {
          if (!trends || trends.length === 0) return null;
          return trends.reduce(function(max, trend) {
            return trend.totalSpend > max.totalSpend ? trend : max;
          });
        },
        findLowestSpendMonth: function(trends) {
          if (!trends || trends.length === 0) return null;
          return trends.reduce(function(min, trend) {
            return trend.totalSpend < min.totalSpend ? trend : min;
          });
        }
      };
    }]);
})();
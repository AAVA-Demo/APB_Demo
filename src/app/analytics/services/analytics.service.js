(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['TransactionFactory', '$q', function(TransactionFactory, $q) {
    var self = this;
    self.getCategorySpend = function() {
      return TransactionFactory.fetchCategoryData().then(function(response) {
        return response.data;
      });
    };
    self.getMonthlyTrend = function() {
      return TransactionFactory.fetchMonthlyTrend().then(function(response) {
        return response.data;
      });
    };
    self.getCardSpend = function() {
      return TransactionFactory.fetchCardSpend().then(function(response) {
        return response.data;
      });
    };
  }]);
})();
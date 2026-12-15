(function() {
  'use strict';
  angular.module('dashboardModule').service('DashboardService', ['KPIAggregator', 'CardDataFactory', '$q', function(KPIAggregator, CardDataFactory, $q) {
    var self = this;
    self.fetchDashboardKPIs = function(userId, token) {
      return CardDataFactory.getCardData(userId, token).then(function(cards) {
        return KPIAggregator.aggregateKPIs(cards);
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();
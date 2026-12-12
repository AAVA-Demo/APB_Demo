(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dataAggregationService', ['$q', 'creditCardDataFactory', function($q, creditCardDataFactory) {
      this.aggregateCardData = function() {
        return creditCardDataFactory.fetchCardSummaries()
          .then(function(summaries) {
            return summaries;
          })
          .catch(function(err) {
            return $q.reject(err);
          });
      };
    }]);
})();
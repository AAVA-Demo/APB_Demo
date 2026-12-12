(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionDataService', ['AnalyticsApiFactory', '$http', '$q', function(AnalyticsApiFactory, $http, $q) {
      var self = this;
      self.getTransactions = function(userId, dateRange) {
        var deferred = $q.defer();
        AnalyticsApiFactory.getTransactions({userId: userId, startDate: dateRange.start, endDate: dateRange.end}).$promise.then(
          function(data) {
            deferred.resolve(data);
          },
          function(error) {
            deferred.reject(error);
          }
        );
        return deferred.promise;
      };
    }]);
})();
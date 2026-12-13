(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    var self = this;
    self.getKPIs = function(userId) {
      var deferred = $q.defer();
      CreditCardDataFactory.getAggregatedMetrics({ userId: userId }).$promise.then(function(data) {
        deferred.resolve(data);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();
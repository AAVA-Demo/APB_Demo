(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('CreditCardService', ['DashboardApiFactory', '$q', function(DashboardApiFactory, $q) {
      var self = this;
      self.getDashboardKPIs = function() {
        var deferred = $q.defer();
        try {
          DashboardApiFactory.getKPIs().$promise.then(
            function(data) {
              deferred.resolve(data);
            },
            function(error) {
              deferred.reject(error);
            }
          );
        } catch (e) {
          deferred.reject(e);
        }
        return deferred.promise;
      };
    }]);
})();
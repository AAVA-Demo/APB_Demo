(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('CreditCardDataService', ['ApiGatewayFactory', '$q', 'API_CONFIG', function(ApiGatewayFactory, $q, API_CONFIG) {
    this.fetchAllCardData = () => {
      const deferred = $q.defer();
      ApiGatewayFactory.get(API_CONFIG.endpoints.cardsSummary).then(
        data => deferred.resolve(data),
        error => deferred.reject(error)
      );
      return deferred.promise;
    };
  }]);
})();
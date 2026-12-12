(function() {
  'use strict';
  angular.module('creditCardApp.cards').factory('CardApiFactory', ['ApiGatewayFactory', '$q', 'API_CONFIG', function(ApiGatewayFactory, $q, API_CONFIG) {
    const factory = {};
    factory.fetchCards = () => {
      const deferred = $q.defer();
      ApiGatewayFactory.get(API_CONFIG.endpoints.cards).then(
        data => deferred.resolve(data),
        error => deferred.reject(error)
      );
      return deferred.promise;
    };
    return factory;
  }]);
})();
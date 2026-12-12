(function() {
  'use strict';
  angular.module('creditCardApp.analytics').factory('TransactionDataFactory', ['ApiGatewayFactory', '$q', 'API_CONFIG', function(ApiGatewayFactory, $q, API_CONFIG) {
    const factory = {};
    factory.fetchTransactions = () => {
      const deferred = $q.defer();
      ApiGatewayFactory.get(API_CONFIG.endpoints.transactions).then(
        data => deferred.resolve(data),
        error => deferred.reject(error)
      );
      return deferred.promise;
    };
    return factory;
  }]);
})();
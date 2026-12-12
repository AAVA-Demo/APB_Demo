(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getCards = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Cards fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
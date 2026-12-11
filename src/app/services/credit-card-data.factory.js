(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q) {
    var apiBase = '/api/cards';
    return {
      getCards: function() {
        var deferred = $q.defer();
        $http.get(apiBase).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      },
      getCardById: function(cardId) {
        var deferred = $q.defer();
        $http.get(apiBase + '/' + cardId).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      }
    };
  }
})();
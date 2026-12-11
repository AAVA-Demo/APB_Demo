(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardRepositoryFactory', ['$resource', '$http', '$q', CardRepositoryFactory]);
  function CardRepositoryFactory($resource, $http, $q) {
    var apiBase = '/api/cards';
    return {
      getCards: function(userId) {
        var deferred = $q.defer();
        $http.get(apiBase + '?userId=' + userId).then(function(response) {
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
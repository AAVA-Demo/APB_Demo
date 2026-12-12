(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardMetadataFactory', CardMetadataFactory);
  CardMetadataFactory.$inject = ['$http', '$q'];
  function CardMetadataFactory($http, $q) {
    var API_BASE = '/api';
    return {
      getCardMetadata: function(cardId) {
        return $http.get(API_BASE + '/cards/' + cardId + '/metadata')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      }
    };
  }
})();
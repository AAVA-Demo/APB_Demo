(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getCardDetails = function(cardIds) {
        var params = cardIds ? { cardIds: cardIds.join(',') } : {};
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cardDetails, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return $q.reject(error);
          });
      };
    }]);
})();
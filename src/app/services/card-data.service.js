(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCards = function(userId) {
        if (!userId) {
          return $q.reject('User ID required');
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards, {
          params: { userId: userId }
        })
          .then(response => response.data)
          .catch(error => {
            console.error('Card data fetch failed:', error);
            return [];
          });
      };
    }]);
})();
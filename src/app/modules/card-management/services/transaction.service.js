(function() {
  'use strict';
  angular.module('app.cardManagement')
    .factory('TransactionService', ['$http', '$q', function($http, $q) {
      return {
        getCardSpend: function(cardId) {
          return $http.get('/api/transactions', { params: { cardId: cardId } })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching card spend:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();
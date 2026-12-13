(function() {
  'use strict';
  angular.module('transactionModule').factory('CreditCardFactory', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var API_BASE = 'https://api.creditcard.demo';
    function getHeaders() {
      return {
        'Authorization': 'Bearer ' + AuthFactory.getToken(),
        'Content-Type': 'application/json'
      };
    }
    return {
      getCardMetadata: function(cardIds) {
        if (!cardIds || !cardIds.length) {
          return $q.resolve([]);
        }
        var queryString = '?ids=' + cardIds.join(',');
        return $http.get(API_BASE + '/api/cards' + queryString, { headers: getHeaders() }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching card metadata:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();
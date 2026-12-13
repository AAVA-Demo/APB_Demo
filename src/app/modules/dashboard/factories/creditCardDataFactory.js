(function() {
  'use strict';
  angular.module('dashboardModule').factory('CreditCardDataFactory', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var API_BASE = 'https://api.creditcard.demo';
    function getHeaders() {
      return {
        'Authorization': 'Bearer ' + AuthFactory.getToken(),
        'Content-Type': 'application/json'
      };
    }
    return {
      fetchAllCards: function() {
        return $http.get(API_BASE + '/api/cards', { headers: getHeaders() }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
      },
      fetchCardById: function(cardId) {
        return $http.get(API_BASE + '/api/cards/' + cardId, { headers: getHeaders() }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching card:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();
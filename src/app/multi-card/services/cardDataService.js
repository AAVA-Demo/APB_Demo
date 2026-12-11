(function() {
  'use strict';
  angular.module('multiCard.module')
    .factory('cardDataService', ['$http', '$q', 'authService', cardDataService]);
  function cardDataService($http, $q, authService) {
    const API_BASE = '/api';
    const getAuthHeaders = () => {
      return {
        headers: {
          'Authorization': `Bearer ${authService.getToken()}`
        }
      };
    };
    return {
      getAllCards: (userId) => {
        return $http.get(`${API_BASE}/cards`, {
          params: { userId: userId },
          ...getAuthHeaders()
        }).then(response => {
          return response.data;
        }).catch(err => {
          console.error('Error fetching cards:', err);
          return $q.reject(err);
        });
      },
      getCardDetails: (cardIds) => {
        return $http.post(`${API_BASE}/cards/details`, { cardIds: cardIds }, getAuthHeaders())
          .then(response => response.data)
          .catch(err => {
            console.error('Error fetching card details:', err);
            return $q.reject(err);
          });
      }
    };
  }
})();
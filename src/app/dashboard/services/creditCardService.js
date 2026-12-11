(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('creditCardService', ['$http', '$q', creditCardService]);
  function creditCardService($http, $q) {
    const API_BASE = '/api';
    return {
      getSummary: (userId) => {
        return $http.get(`${API_BASE}/cards/summary`, {
          params: { userId: userId }
        }).then(response => {
          return response.data;
        }).catch(err => {
          console.error('Error fetching card summary:', err);
          return $q.reject(err);
        });
      },
      getAllCards: (userId) => {
        return $http.get(`${API_BASE}/cards`, {
          params: { userId: userId }
        }).then(response => {
          return response.data;
        }).catch(err => {
          console.error('Error fetching cards:', err);
          return $q.reject(err);
        });
      }
    };
  }
})();
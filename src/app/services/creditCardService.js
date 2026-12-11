(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getAllCards = function() {
      return $http.get(`${API_BASE}/cards`).then(response => response.data).catch(err => {
        console.error('Error fetching cards:', err);
        return $q.reject(err);
      });
    };
    this.getCards = function(userId) {
      return $http.get(`${API_BASE}/cards`, { params: { userId: userId } }).then(response => response.data).catch(err => {
        console.error('Error fetching cards for user:', err);
        return $q.reject(err);
      });
    };
  }]);
})();
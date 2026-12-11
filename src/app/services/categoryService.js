(function() {
  'use strict';
  angular.module('creditCardApp').service('categoryService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.classifyTransactions = function(transactions) {
      return $http.post(`${API_BASE}/categories/classify`, transactions).then(response => response.data).catch(err => {
        console.error('Error classifying transactions:', err);
        return $q.reject(err);
      });
    };
  }]);
})();
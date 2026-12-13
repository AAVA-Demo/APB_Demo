(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionFactory', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api/transactions';
      return {
        getMonthlyTransactions: function(userId) {
          const currentMonth = new Date().toISOString().slice(0, 7);
          return $http.get(`${BASE_URL}?userId=${userId}&month=current`)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching monthly transactions:', error);
              return $q.reject(error);
            });
        },
        getTransactions: function(userId, startDate, endDate) {
          let url = `${BASE_URL}?userId=${userId}`;
          if (startDate) url += `&startDate=${startDate}`;
          if (endDate) url += `&endDate=${endDate}`;
          return $http.get(url)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching transactions:', error);
              return $q.reject(error);
            });
        },
        getCardTransactions: function(cardId) {
          return $http.get(`${BASE_URL}?cardId=${cardId}`)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching card transactions:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();
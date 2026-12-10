(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('CreditCardService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api';
      this.getDashboardData = function() {
        var kpisPromise = $http.get(API_BASE + '/dashboard/kpis');
        var cardsPromise = $http.get(API_BASE + '/cards');
        return $q.all([kpisPromise, cardsPromise])
          .then(function(responses) {
            return {
              kpis: responses[0].data,
              cards: responses[1].data
            };
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.getKPIs = function() {
        return $http.get(API_BASE + '/dashboard/kpis')
          .then(function(response) {
            return response.data;
          });
      };
      this.getCards = function() {
        return $http.get(API_BASE + '/cards')
          .then(function(response) {
            return response.data;
          });
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('cardDataService', ['$http', '$q', 'authService', function($http, $q, authService) {
      var self = this;
      var API_BASE = '/api';
      
      self.fetchCards = function() {
        var deferred = $q.defer();
        var token = authService.getUserToken();
        
        $http({
          method: 'GET',
          url: API_BASE + '/cards',
          headers: {'Authorization': 'Bearer ' + token}
        })
        .then(function(response) {
          deferred.resolve(response.data || self.getMockCards());
        })
        .catch(function(error) {
          deferred.resolve(self.getMockCards());
        });
        
        return deferred.promise;
      };
      
      self.getMockCards = function() {
        return [
          {cardId: 'c1', cardNumber: '**** 1234', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000},
          {cardId: 'c2', cardNumber: '**** 5678', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000},
          {cardId: 'c3', cardNumber: '**** 9012', creditLimit: 75000, currentBalance: 20000, availableCredit: 55000}
        ];
      };
    }]);
})();
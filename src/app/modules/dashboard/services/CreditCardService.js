(function() {
  'use strict';
  angular.module('dashboard.module').service('CreditCardService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var self = this;
    self.fetchCreditCards = function(userId) {
      var deferred = $q.defer();
      var token = AuthService.getToken();
      var config = {headers: {'Authorization': 'Bearer ' + token}};
      $http.get('/api/creditcards?userId=' + userId, config)
        .then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();
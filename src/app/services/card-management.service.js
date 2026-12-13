(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['$http', '$q', function($http, $q) {
      var service = this;
      var API_BASE = '/api';
      service.getAllCards = function() {
        var deferred = $q.defer();
        $http.get(API_BASE + '/cards')
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      service.addCard = function(cardData) {
        return $http.post(API_BASE + '/cards', cardData);
      };
    }]);
})();
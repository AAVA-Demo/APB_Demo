(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('userProfileService', ['$http', '$q', 'authService', function($http, $q, authService) {
      this.getUserProfile = function() {
        const deferred = $q.defer();
        const userId = authService.getUserId();
        $http.get('/api/users/' + userId + '/profile').then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          const mockProfile = {
            userId: userId,
            userName: 'John Doe',
            email: 'john.doe@example.com',
            cardIds: ['card1', 'card2', 'card3']
          };
          deferred.resolve(mockProfile);
        });
        return deferred.promise;
      };
    }]);
})();
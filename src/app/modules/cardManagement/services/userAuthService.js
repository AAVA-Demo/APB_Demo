(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('userAuthService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getUserCardAssociations: getUserCardAssociations
      };
      return service;

      function getUserCardAssociations() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userCards)
          .then(function(response) {
            return response.data || generateMockAssociations();
          })
          .catch(function(error) {
            console.error('Error fetching user card associations:', error);
            return generateMockAssociations();
          });
      }

      function generateMockAssociations() {
        return {
          userId: 'USER001',
          cardIds: ['CC001', 'CC002', 'CC003', 'CC004', 'CC005', 'CC006', 'CC007', 'CC008', 'CC009', 'CC010']
        };
      }
    }]);
})();
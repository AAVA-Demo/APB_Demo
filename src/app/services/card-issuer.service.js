(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardIssuerService', ['$http', '$q', function($http, $q) {
      function getIssuerMetadata(issuerName) {
        return $http.get('/api/issuers/' + issuerName)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Issuer metadata fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getMockIssuerData(issuerName) {
        var issuers = {
          'Visa': { name: 'Visa', logo: 'https://via.placeholder.com/80x50?text=VISA', contactNumber: '1-800-VISA' },
          'MasterCard': { name: 'MasterCard', logo: 'https://via.placeholder.com/80x50?text=MC', contactNumber: '1-800-MC' },
          'American Express': { name: 'American Express', logo: 'https://via.placeholder.com/80x50?text=AMEX', contactNumber: '1-800-AMEX' }
        };
        return $q.resolve(issuers[issuerName] || {});
      }
      
      return {
        getIssuerMetadata: getIssuerMetadata,
        getMockIssuerData: getMockIssuerData
      };
    }]);
})();
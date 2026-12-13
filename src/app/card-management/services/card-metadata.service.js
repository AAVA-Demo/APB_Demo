(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardMetadataService', ['$http', '$q', 'localStorageService', CardMetadataService]);
  function CardMetadataService($http, $q, localStorageService) {
    this.getCardMetadata = function(cardIds) {
      return $http.get('/api/cards/metadata', { params: { cardIds: cardIds.join(',') } }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.updateCardMetadata = function(cardId, metadata) {
      const optimisticData = localStorageService.get('cardMetadata_' + cardId);
      localStorageService.set('cardMetadata_' + cardId, metadata);
      return $http.post('/api/cards/metadata', { cardId: cardId, metadata: metadata }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        if (optimisticData) {
          localStorageService.set('cardMetadata_' + cardId, optimisticData);
        }
        return $q.reject(error);
      });
    };
  }
})();
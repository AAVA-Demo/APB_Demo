(function() {
  'use strict';
  angular.module('multiCardModule')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCardIds = function(userId) {
        var mockCardIds = ['card001', 'card002', 'card003', 'card004'];
        return $q.resolve(mockCardIds);
      };
    }]);
})();
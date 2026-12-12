(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('creditCardDataService', ['$http', '$q', 'dataRepositoryService', function($http, $q, dataRepositoryService) {
      this.getAllCards = function() {
        return dataRepositoryService.fetchCards();
      };
    }]);
})();
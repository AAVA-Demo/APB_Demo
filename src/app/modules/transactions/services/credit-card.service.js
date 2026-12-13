(function() {
  'use strict';
  angular.module('transactionManagement')
    .service('CreditCardService', ['ApiFactory', function(ApiFactory) {
      this.getAllCards = function() {
        return ApiFactory.get('/api/cards').then(function(response) {
          return response.data;
        });
      };
    }]);
})();
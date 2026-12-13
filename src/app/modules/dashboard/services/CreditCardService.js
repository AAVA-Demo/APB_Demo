(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardService', ['$q', 'MockDataService', function($q, MockDataService) {
      var self = this;
      self.getAllCards = function() {
        var deferred = $q.defer();
        try {
          var cards = MockDataService.getCreditCards();
          deferred.resolve(cards);
        } catch (error) {
          deferred.reject(error);
        }
        return deferred.promise;
      };
    }]);
})();
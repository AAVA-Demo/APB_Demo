(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardFactory', ['$http', '$q', function($http, $q) {
    return {
      getUserCards: function(userId) {
        return $q.resolve(['card1', 'card2', 'card3']);
      }
    };
  }]);
})();
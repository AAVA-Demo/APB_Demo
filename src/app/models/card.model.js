(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardModel', [function() {
      function Card(data) {
        this.cardId = data.cardId || '';
        this.userId = data.userId || '';
        this.cardNumber = data.cardNumber || '';
        this.cardType = data.cardType || '';
        this.bankName = data.bankName || '';
        this.balance = data.balance || 0;
        this.creditLimit = data.creditLimit || 0;
        this.availableCredit = data.availableCredit || 0;
        this.isActive = data.isActive !== undefined ? data.isActive : true;
      }
      return Card;
    }]);
})();
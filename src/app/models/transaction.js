(function() {
  'use strict';
  angular.module('creditCardApp').factory('Transaction', [function() {
    function Transaction(data) {
      this.id = data.id || '';
      this.cardId = data.cardId || '';
      this.amount = data.amount || 0;
      this.category = data.category || 'Miscellaneous';
      this.date = data.date ? new Date(data.date) : new Date();
      this.description = data.description || '';
      this.merchantName = data.merchantName || '';
    }
    return Transaction;
  }]);
})();
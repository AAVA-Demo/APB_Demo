(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardSpend', [function() {
    function CardSpend(data) {
      this.cardId = data.cardId || '';
      this.cardNumber = data.cardNumber || '';
      this.timePeriod = data.timePeriod || 'monthly';
      this.totalSpend = data.totalSpend || 0;
      this.categoryBreakdown = data.categoryBreakdown || {};
      this.transactionCount = data.transactionCount || 0;
    }
    return CardSpend;
  }]);
})();
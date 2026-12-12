(function() {
  'use strict';
  window.Transaction = class Transaction {
    constructor(data) {
      this.transactionId = data.transactionId;
      this.cardId = data.cardId;
      this.amount = data.amount;
      this.currency = data.currency || 'USD';
      this.category = data.category;
      this.merchantName = data.merchantName;
      this.transactionDate = new Date(data.transactionDate);
      this.description = data.description || '';
    }
  };
})();
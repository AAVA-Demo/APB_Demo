(function() {
  'use strict';
  window.Transaction = class Transaction {
    constructor(data) {
      this.transactionId = data.transactionId;
      this.cardId = data.cardId;
      this.amount = data.amount;
      this.category = data.category;
      this.merchant = data.merchant;
      this.transactionDate = new Date(data.transactionDate);
      this.description = data.description;
    }
  };
  window.SPENDING_CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
})();
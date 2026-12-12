(function() {
  'use strict';
  window.SpendingCategory = class SpendingCategory {
    constructor(categoryName) {
      this.categoryName = categoryName;
      this.totalAmount = 0;
      this.transactionCount = 0;
      this.percentage = 0;
    }
    addTransaction(amount) {
      this.totalAmount += amount;
      this.transactionCount++;
    }
    calculatePercentage(totalSpend) {
      this.percentage = totalSpend > 0 ? ((this.totalAmount / totalSpend) * 100).toFixed(2) : 0;
    }
  };
})();
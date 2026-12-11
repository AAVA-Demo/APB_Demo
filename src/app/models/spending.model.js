(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('SpendingModel', [function() {
      function Transaction(data) {
        this.transactionId = data.transactionId || '';
        this.cardId = data.cardId || '';
        this.amount = data.amount || 0;
        this.category = data.category || '';
        this.date = data.date || new Date();
        this.merchantName = data.merchantName || '';
      }
      function CategorySpending(data) {
        this.category = data.category || '';
        this.totalAmount = data.totalAmount || 0;
        this.transactionCount = data.transactionCount || 0;
        this.percentage = data.percentage || 0;
      }
      function MonthlyTrend(data) {
        this.month = data.month || '';
        this.totalSpend = data.totalSpend || 0;
        this.categoryBreakdown = data.categoryBreakdown || [];
      }
      return {
        Transaction: Transaction,
        CategorySpending: CategorySpending,
        MonthlyTrend: MonthlyTrend
      };
    }]);
})();
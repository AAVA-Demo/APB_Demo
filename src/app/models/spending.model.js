(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('SpendingModel', [function() {
      function SpendingAnalytics() {
        this.categorySpending = [];
        this.monthlyTrends = [];
        this.totalSpend = 0;
      }
      function CategorySpend() {
        this.category = '';
        this.amount = 0;
        this.percentage = 0;
        this.transactionCount = 0;
      }
      function MonthlySpend() {
        this.month = '';
        this.totalAmount = 0;
        this.categoryBreakdown = [];
      }
      function Transaction() {
        this.transactionId = '';
        this.date = null;
        this.description = '';
        this.category = '';
        this.amount = 0;
        this.cardId = '';
      }
      return {
        SpendingAnalytics: SpendingAnalytics,
        CategorySpend: CategorySpend,
        MonthlySpend: MonthlySpend,
        Transaction: Transaction
      };
    }]);
})();
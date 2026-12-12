(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('SpendingInsightModel', [function() {
      class CategorySpend {
        constructor(data) {
          this.category = data.category || '';
          this.amount = data.amount || 0;
          this.percentage = data.percentage || 0;
          this.transactionCount = data.transactionCount || 0;
        }
      }
      class MonthlySpend {
        constructor(data) {
          this.month = data.month || '';
          this.amount = data.amount || 0;
        }
      }
      class CardSpend {
        constructor(data) {
          this.cardId = data.cardId || '';
          this.cardName = data.cardName || '';
          this.amount = data.amount || 0;
          this.percentage = data.percentage || 0;
        }
      }
      class SpendingInsight {
        constructor(data) {
          this.categoryBreakdown = (data.categoryBreakdown || []).map(c => new CategorySpend(c));
          this.monthlyTrend = (data.monthlyTrend || []).map(m => new MonthlySpend(m));
          this.cardWiseSpend = (data.cardWiseSpend || []).map(c => new CardSpend(c));
          this.totalSpend = data.totalSpend || 0;
          this.period = data.period || 'Last 6 months';
        }
      }
      return { SpendingInsight, CategorySpend, MonthlySpend, CardSpend };
    }]);
})();
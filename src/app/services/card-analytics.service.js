(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAnalyticsService', ['$http', '$q', function($http, $q) {
      this.getCardSpendSummaries = function(cardIds) {
        var mockSummaries = cardIds.map(function(cardId, idx) {
          return {
            cardId: cardId,
            monthlySpend: [3200, 4150, 3890, 4200, 3750, 4100][idx % 6] || 3500,
            trendData: [
              {month: 'Jan', amount: 3200},
              {month: 'Feb', amount: 3800},
              {month: 'Mar', amount: 4100},
              {month: 'Apr', amount: 3600},
              {month: 'May', amount: 4200},
              {month: 'Jun', amount: 3900}
            ],
            categoryBreakdown: [
              {category: 'Food & Dining', amount: 1200},
              {category: 'Shopping', amount: 800},
              {category: 'Fuel', amount: 450},
              {category: 'Travel', amount: 600},
              {category: 'Entertainment', amount: 350}
            ]
          };
        });
        return $q.resolve(mockSummaries);
      };
      
      this.getCardSpendTrends = function(cardId, months) {
        var mockTrends = [];
        var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        for (var i = 0; i < (months || 6); i++) {
          mockTrends.push({
            month: monthNames[i],
            amount: Math.floor(Math.random() * 2000) + 3000
          });
        }
        return $q.resolve(mockTrends);
      };
    }]);
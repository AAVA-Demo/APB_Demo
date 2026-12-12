(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('SpendAnalysisService', ['$q', 'ApiService', function($q, ApiService) {
      this.getCardTrends = function(cardId) {
        return ApiService.get('/cards/' + cardId + '/trends')
          .catch(function() {
            var mockTrends = {
              cardId: cardId,
              monthlyData: [
                { month: 'Jan', spend: 2800 },
                { month: 'Feb', spend: 3100 },
                { month: 'Mar', spend: 2950 },
                { month: 'Apr', spend: 3400 },
                { month: 'May', spend: 3200 },
                { month: 'Jun', spend: 3650 }
              ]
            };
            return $q.resolve(mockTrends);
          });
      };
    }]);
})();
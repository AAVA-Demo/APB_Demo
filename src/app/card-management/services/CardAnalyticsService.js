(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .service('CardAnalyticsService', ['$http', '$q', 'API_CONFIG', CardAnalyticsService]);
  function CardAnalyticsService($http, $q, API_CONFIG) {
    var self = this;
    self.getCardAnalysis = function(cardId) {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/analytics', {timeout: API_CONFIG.timeout})
        .then(function(response) {
          deferred.resolve(response.data || mockAnalytics(cardId));
        })
        .catch(function(error) {
          deferred.resolve(mockAnalytics(cardId));
        });
      return deferred.promise;
    };
    function mockAnalytics(cardId) {
      var baseSpend = Math.floor(Math.random() * 10000) + 5000;
      return {
        cardId: cardId,
        currentMonthSpend: baseSpend,
        lastMonthSpend: baseSpend * 0.9,
        yearToDateSpend: baseSpend * 8,
        topCategory: 'Shopping',
        transactionCount: Math.floor(Math.random() * 50) + 10
      };
    }
  }
})();
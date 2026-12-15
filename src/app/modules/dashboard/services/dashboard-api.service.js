(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardApiService', ['$http', '$q', 'API_CONFIG', 'KpiCalculator', function($http, $q, API_CONFIG, KpiCalculator) {
      var self = this;
      self.getDashboardData = function(userId) {
        var deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.dashboard,
          params: { userId: userId || 'user123' },
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          var cards = response.data.cards || [];
          var aggregatedKpis = KpiCalculator.calculateAggregatedKpis(cards);
          var dashboardData = {
            userId: userId,
            cards: cards,
            aggregatedKpis: aggregatedKpis,
            lastUpdated: new Date().toISOString()
          };
          deferred.resolve(dashboardData);
        }).catch(function(error) {
          console.error('Dashboard API Error:', error);
          var mockData = self._getMockData(userId);
          deferred.resolve(mockData);
        });
        return deferred.promise;
      };
      self._getMockData = function(userId) {
        var cards = [
          {
            cardId: 'card-001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 5000,
            currentBalance: 2000,
            availableCredit: 3000,
            monthlySpend: 1200,
            outstandingAmount: 2000,
            dueDate: '2026-01-15'
          },
          {
            cardId: 'card-002',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            creditLimit: 10000,
            currentBalance: 3500,
            availableCredit: 6500,
            monthlySpend: 2800,
            outstandingAmount: 3500,
            dueDate: '2026-01-20'
          },
          {
            cardId: 'card-003',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 15000,
            currentBalance: 5000,
            availableCredit: 10000,
            monthlySpend: 4500,
            outstandingAmount: 5000,
            dueDate: '2026-01-25'
          }
        ];
        return {
          userId: userId,
          cards: cards,
          aggregatedKpis: KpiCalculator.calculateAggregatedKpis(cards),
          lastUpdated: new Date().toISOString()
        };
      };
    }]);
})();
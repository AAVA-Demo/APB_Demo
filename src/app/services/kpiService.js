(function() {
    'use strict';
    angular.module('creditCardApp').service('KPIService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
        const self = this;
        let cachedKPIs = null;
        self.getDashboardKPIs = function() {
            const deferred = $q.defer();
            $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.creditCards)
                .then(function(response) {
                    const cards = response.data || mockCreditCards();
                    const dashboardKPI = {
                        totalMonthlySpend: cards.reduce((sum, card) => sum + (card.monthlySpend || 0), 0),
                        totalCreditLimit: cards.reduce((sum, card) => sum + (card.creditLimit || 0), 0),
                        totalAvailableCredit: cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0),
                        totalOutstanding: cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0),
                        cards: cards
                    };
                    cachedKPIs = dashboardKPI;
                    deferred.resolve(dashboardKPI);
                }, function(error) {
                    const mockData = {
                        totalMonthlySpend: 0,
                        totalCreditLimit: 0,
                        totalAvailableCredit: 0,
                        totalOutstanding: 0,
                        cards: mockCreditCards()
                    };
                    mockData.totalMonthlySpend = mockData.cards.reduce((sum, card) => sum + card.monthlySpend, 0);
                    mockData.totalCreditLimit = mockData.cards.reduce((sum, card) => sum + card.creditLimit, 0);
                    mockData.totalAvailableCredit = mockData.cards.reduce((sum, card) => sum + card.availableCredit, 0);
                    mockData.totalOutstanding = mockData.cards.reduce((sum, card) => sum + card.outstandingAmount, 0);
                    cachedKPIs = mockData;
                    deferred.resolve(mockData);
                });
            return deferred.promise;
        };
        self.getCachedKPIs = function() {
            return cachedKPIs;
        };
        function mockCreditCards() {
            return [
                {cardId: 'card1', cardName: 'Visa Platinum', cardNumber: '**** 1234', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500},
                {cardId: 'card2', cardName: 'MasterCard Gold', cardNumber: '**** 5678', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 4200},
                {cardId: 'card3', cardName: 'Amex Blue', cardNumber: '**** 9012', creditLimit: 40000, availableCredit: 28000, outstandingAmount: 12000, monthlySpend: 6300}
            ];
        }
    }]);
})();
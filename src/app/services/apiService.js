(function() {
  'use strict';
  angular.module('creditCardApp').service('apiService', ['$http', '$q', function($http, $q) {
    const BASE_URL = 'https://api.example.com';
    const mockMode = true;
    const mockData = {
      cards: [
        {cardId: 'c1', cardNumber: '1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, expiryDate: '12/25', isActive: true, currentMonthSpend: 8500},
        {cardId: 'c2', cardNumber: '5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, expiryDate: '06/26', isActive: true, currentMonthSpend: 5200},
        {cardId: 'c3', cardNumber: '9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 70000, availableCredit: 50000, outstandingAmount: 20000, expiryDate: '09/27', isActive: true, currentMonthSpend: 12300}
      ],
      transactions: [
        {transactionId: 't1', cardId: 'c1', amount: 1500, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15', description: 'Dinner'},
        {transactionId: 't2', cardId: 'c1', amount: 3000, category: 'Shopping', merchant: 'Mall XYZ', transactionDate: '2024-01-20', description: 'Clothing'},
        {transactionId: 't3', cardId: 'c1', amount: 2000, category: 'Fuel', merchant: 'Gas Station', transactionDate: '2024-01-25', description: 'Fuel'},
        {transactionId: 't4', cardId: 'c1', amount: 2000, category: 'Entertainment', merchant: 'Cinema', transactionDate: '2024-01-28', description: 'Movie'},
        {transactionId: 't5', cardId: 'c2', amount: 2500, category: 'Travel', merchant: 'Airline', transactionDate: '2024-01-10', description: 'Flight'},
        {transactionId: 't6', cardId: 'c2', amount: 1200, category: 'Utilities', merchant: 'Electric Co', transactionDate: '2024-01-12', description: 'Bill'},
        {transactionId: 't7', cardId: 'c2', amount: 1500, category: 'Healthcare', merchant: 'Hospital', transactionDate: '2024-01-18', description: 'Checkup'},
        {transactionId: 't8', cardId: 'c3', amount: 5000, category: 'Education', merchant: 'University', transactionDate: '2024-01-05', description: 'Tuition'},
        {transactionId: 't9', cardId: 'c3', amount: 3300, category: 'Shopping', merchant: 'Electronics Store', transactionDate: '2024-01-22', description: 'Laptop'},
        {transactionId: 't10', cardId: 'c3', amount: 4000, category: 'Miscellaneous', merchant: 'Various', transactionDate: '2024-01-30', description: 'Others'}
      ],
      monthlyTrends: [
        {month: '2023-02', totalSpend: 18000, transactionCount: 25},
        {month: '2023-03', totalSpend: 22000, transactionCount: 30},
        {month: '2023-04', totalSpend: 19500, transactionCount: 28},
        {month: '2023-05', totalSpend: 21000, transactionCount: 32},
        {month: '2023-06', totalSpend: 24000, transactionCount: 35},
        {month: '2023-07', totalSpend: 26000, transactionCount: 38},
        {month: '2023-08', totalSpend: 23000, transactionCount: 33},
        {month: '2023-09', totalSpend: 25000, transactionCount: 36},
        {month: '2023-10', totalSpend: 27000, transactionCount: 40},
        {month: '2023-11', totalSpend: 28500, transactionCount: 42},
        {month: '2023-12', totalSpend: 30000, transactionCount: 45},
        {month: '2024-01', totalSpend: 26000, transactionCount: 37}
      ]
    };
    this.get = function(endpoint) {
      if (mockMode) {
        const deferred = $q.defer();
        setTimeout(() => {
          if (endpoint.includes('/cards/portfolio')) {
            deferred.resolve({data: mockData.cards});
          } else if (endpoint.includes('/cards/') && endpoint.includes('/metrics')) {
            const cardId = endpoint.split('/')[3];
            const card = mockData.cards.find(c => c.cardId === cardId);
            if (card) {
              const cardTransactions = mockData.transactions.filter(t => t.cardId === cardId);
              deferred.resolve({data: {cardId: card.cardId, monthlySpend: card.currentMonthSpend, utilizationPercentage: ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2), transactionCount: cardTransactions.length, lastTransactionDate: cardTransactions[cardTransactions.length - 1]?.transactionDate}});
            } else {
              deferred.reject({status: 404, data: 'Card not found'});
            }
          } else if (endpoint.includes('/cards')) {
            deferred.resolve({data: mockData.cards});
          } else if (endpoint.includes('/transactions')) {
            deferred.resolve({data: mockData.transactions});
          } else if (endpoint.includes('/analytics/monthly-trends')) {
            deferred.resolve({data: mockData.monthlyTrends});
          } else {
            deferred.reject({status: 404, data: 'Endpoint not found'});
          }
        }, 300);
        return deferred.promise;
      }
      return $http.get(BASE_URL + endpoint, {headers: {'Authorization': 'Bearer token'}}).then(response => response, error => $q.reject(error));
    };
    this.post = function(endpoint, data) {
      if (mockMode) {
        return $q.resolve({data: {success: true}});
      }
      return $http.post(BASE_URL + endpoint, data, {headers: {'Authorization': 'Bearer token'}}).then(response => response, error => $q.reject(error));
    };
  }]);
})();
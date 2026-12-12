(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardFactory', ['$http', '$q', '$cacheFactory', 'ApiGatewayService', function($http, $q, $cacheFactory, ApiGatewayService) {
    const cache = $cacheFactory('creditCardCache');
    const CACHE_TTL = 120000;
    const mockCards = [
      { cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, issuer: 'Chase' },
      { cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, issuer: 'Citi' },
      { cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, availableCredit: 18000, outstandingAmount: 2000, monthlySpend: 950, issuer: 'American Express' }
    ];
    const mockTransactions = [
      { transactionId: 'T001', cardId: 'CC001', amount: 45.50, date: '2024-01-15', merchant: 'Starbucks', category: 'Food & Dining', description: 'Coffee' },
      { transactionId: 'T002', cardId: 'CC001', amount: 120.00, date: '2024-01-20', merchant: 'Shell Gas Station', category: 'Fuel', description: 'Gas' },
      { transactionId: 'T003', cardId: 'CC002', amount: 299.99, date: '2024-01-22', merchant: 'Amazon', category: 'Shopping', description: 'Electronics' },
      { transactionId: 'T004', cardId: 'CC002', amount: 85.00, date: '2024-02-05', merchant: 'Restaurant', category: 'Food & Dining', description: 'Dinner' },
      { transactionId: 'T005', cardId: 'CC003', amount: 450.00, date: '2024-02-10', merchant: 'Delta Airlines', category: 'Travel', description: 'Flight' },
      { transactionId: 'T006', cardId: 'CC001', amount: 60.00, date: '2024-02-14', merchant: 'Cinema', category: 'Entertainment', description: 'Movie tickets' },
      { transactionId: 'T007', cardId: 'CC002', amount: 150.00, date: '2024-03-01', merchant: 'Electric Company', category: 'Utilities', description: 'Bill' },
      { transactionId: 'T008', cardId: 'CC003', amount: 200.00, date: '2024-03-05', merchant: 'Pharmacy', category: 'Healthcare', description: 'Prescription' }
    ];
    return {
      getAllCards: function() {
        const cached = cache.get('allCards');
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return ApiGatewayService.get('/cards').catch(() => {
          const data = mockCards;
          cache.put('allCards', { data: data, timestamp: Date.now() });
          return data;
        });
      },
      getTransactionHistory: function(cardId) {
        const cacheKey = 'transactions_' + cardId;
        const cached = cache.get(cacheKey);
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return ApiGatewayService.get('/transactions?cardId=' + cardId).catch(() => {
          const data = mockTransactions.filter(t => !cardId || t.cardId === cardId);
          cache.put(cacheKey, { data: data, timestamp: Date.now() });
          return data;
        });
      },
      getAllTransactions: function() {
        const cached = cache.get('allTransactions');
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return ApiGatewayService.get('/transactions').catch(() => {
          const data = mockTransactions;
          cache.put('allTransactions', { data: data, timestamp: Date.now() });
          return data;
        });
      }
    };
  }]);
})();
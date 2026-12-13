(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getTransactions = function(cardId, page, pageSize) {
        const params = { page: page || 1, pageSize: pageSize || 20 };
        if (cardId) params.cardId = cardId;
        return ApiFactory.get('/api/transactions', params)
          .catch(error => {
            console.error('Error fetching transactions:', error);
            return {
              transactions: [
                { transactionId: 'T001', cardId: '1', cardName: 'Visa Platinum', amount: 125.50, currency: 'USD', category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner', status: 'posted' },
                { transactionId: 'T002', cardId: '1', cardName: 'Visa Platinum', amount: 65.00, currency: 'USD', category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: new Date('2024-01-14'), description: 'Fuel', status: 'posted' },
                { transactionId: 'T003', cardId: '2', cardName: 'MasterCard Gold', amount: 450.00, currency: 'USD', category: 'Shopping', merchant: 'Electronics Store', transactionDate: new Date('2024-01-13'), description: 'Headphones', status: 'posted' },
                { transactionId: 'T004', cardId: '2', cardName: 'MasterCard Gold', amount: 89.99, currency: 'USD', category: 'Entertainment', merchant: 'Cinema Plus', transactionDate: new Date('2024-01-12'), description: 'Movie tickets', status: 'posted' },
                { transactionId: 'T005', cardId: '3', cardName: 'Amex Blue', amount: 1200.00, currency: 'USD', category: 'Travel', merchant: 'Airlines Inc', transactionDate: new Date('2024-01-11'), description: 'Flight booking', status: 'posted' },
                { transactionId: 'T006', cardId: '1', cardName: 'Visa Platinum', amount: 55.75, currency: 'USD', category: 'Utilities', merchant: 'Electric Company', transactionDate: new Date('2024-01-10'), description: 'Electricity bill', status: 'posted' },
                { transactionId: 'T007', cardId: '3', cardName: 'Amex Blue', amount: 150.00, currency: 'USD', category: 'Healthcare', merchant: 'Medical Center', transactionDate: new Date('2024-01-09'), description: 'Consultation', status: 'posted' },
                { transactionId: 'T008', cardId: '2', cardName: 'MasterCard Gold', amount: 320.00, currency: 'USD', category: 'Education', merchant: 'Online Course Platform', transactionDate: new Date('2024-01-08'), description: 'Course fee', status: 'posted' },
                { transactionId: 'T009', cardId: '1', cardName: 'Visa Platinum', amount: 45.00, currency: 'USD', category: 'Miscellaneous', merchant: 'General Store', transactionDate: new Date('2024-01-07'), description: 'Misc items', status: 'posted' },
                { transactionId: 'T010', cardId: '3', cardName: 'Amex Blue', amount: 220.00, currency: 'USD', category: 'Food & Dining', merchant: 'Fine Dining Restaurant', transactionDate: new Date('2024-01-06'), description: 'Anniversary dinner', status: 'posted' }
              ],
              totalCount: 10,
              pageNumber: 1,
              pageSize: 20
            };
          });
      };
    }]);
})();
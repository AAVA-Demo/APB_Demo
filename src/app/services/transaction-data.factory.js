(function() {
  'use strict';
  angular.module('creditCard.services')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const mockTransactions = [
        { transactionId: 'T001', cardId: 'C001', amount: 1200, category: 'Food & Dining', transactionDate: new Date('2024-01-05'), description: 'Restaurant' },
        { transactionId: 'T002', cardId: 'C001', amount: 800, category: 'Fuel', transactionDate: new Date('2024-01-06'), description: 'Gas Station' },
        { transactionId: 'T003', cardId: 'C002', amount: 3500, category: 'Shopping', transactionDate: new Date('2024-01-07'), description: 'Electronics' },
        { transactionId: 'T004', cardId: 'C001', amount: 2500, category: 'Travel', transactionDate: new Date('2024-01-08'), description: 'Flight Booking' },
        { transactionId: 'T005', cardId: 'C003', amount: 1500, category: 'Entertainment', transactionDate: new Date('2024-01-09'), description: 'Concert Tickets' },
        { transactionId: 'T006', cardId: 'C002', amount: 900, category: 'Utilities', transactionDate: new Date('2024-01-10'), description: 'Electric Bill' },
        { transactionId: 'T007', cardId: 'C003', amount: 4000, category: 'Healthcare', transactionDate: new Date('2024-01-11'), description: 'Medical' },
        { transactionId: 'T008', cardId: 'C001', amount: 2000, category: 'Education', transactionDate: new Date('2024-01-12'), description: 'Course Fee' },
        { transactionId: 'T009', cardId: 'C002', amount: 600, category: 'Miscellaneous', transactionDate: new Date('2024-01-13'), description: 'Other' },
        { transactionId: 'T010', cardId: 'C003', amount: 1800, category: 'Food & Dining', transactionDate: new Date('2024-01-14'), description: 'Groceries' },
        { transactionId: 'T011', cardId: 'C001', amount: 1000, category: 'Shopping', transactionDate: new Date('2023-12-20'), description: 'Clothing' },
        { transactionId: 'T012', cardId: 'C002', amount: 2200, category: 'Travel', transactionDate: new Date('2023-12-22'), description: 'Hotel' },
        { transactionId: 'T013', cardId: 'C003', amount: 700, category: 'Fuel', transactionDate: new Date('2023-12-25'), description: 'Gas' },
        { transactionId: 'T014', cardId: 'C001', amount: 1500, category: 'Entertainment', transactionDate: new Date('2023-11-15'), description: 'Movies' },
        { transactionId: 'T015', cardId: 'C002', amount: 3000, category: 'Shopping', transactionDate: new Date('2023-11-18'), description: 'Furniture' }
      ];
      return {
        fetchTransactions: function(dateRange) {
          const deferred = $q.defer();
          setTimeout(() => {
            let filtered = mockTransactions;
            if (dateRange && dateRange.start && dateRange.end) {
              filtered = mockTransactions.filter(t => {
                const tDate = new Date(t.transactionDate);
                return tDate >= dateRange.start && tDate <= dateRange.end;
              });
            }
            deferred.resolve(angular.copy(filtered));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('transactionModule')
    .service('transactionRepositoryService', ['$http', '$q', function($http, $q) {
      this.fetchTransactions = function(cardId, page, pageSize) {
        const deferred = $q.defer();
        const allTransactions = [
          {transactionId: 'T001', cardId: 'C001', cardName: 'Platinum Card', amount: 5000, date: new Date('2024-01-10'), merchant: 'Restaurant ABC', category: 'Food & Dining', transactionType: 'debit'},
          {transactionId: 'T002', cardId: 'C001', cardName: 'Platinum Card', amount: 3000, date: new Date('2024-01-15'), merchant: 'Petrol Pump XYZ', category: 'Fuel', transactionType: 'debit'},
          {transactionId: 'T003', cardId: 'C002', cardName: 'Gold Card', amount: 2000, date: new Date('2024-01-20'), merchant: 'Mall Store', category: 'Shopping', transactionType: 'debit'},
          {transactionId: 'T004', cardId: 'C003', cardName: 'Silver Card', amount: 1500, date: new Date('2024-01-25'), merchant: 'Movie Theatre', category: 'Entertainment', transactionType: 'debit'},
          {transactionId: 'T005', cardId: 'C001', cardName: 'Platinum Card', amount: 4000, date: new Date('2023-12-10'), merchant: 'Flight Booking', category: 'Travel', transactionType: 'debit'},
          {transactionId: 'T006', cardId: 'C002', cardName: 'Gold Card', amount: 1000, date: new Date('2023-12-15'), merchant: 'Electricity Bill', category: 'Utilities', transactionType: 'debit'}
        ];
        
        let filtered = cardId ? allTransactions.filter(function(txn) { return txn.cardId === cardId; }) : allTransactions;
        const totalPages = Math.ceil(filtered.length / pageSize);
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginatedTransactions = filtered.slice(start, end);
        
        setTimeout(function() {
          deferred.resolve({transactions: paginatedTransactions, totalPages: totalPages});
        }, 100);
        return deferred.promise;
      };
      
      this.fetchAllTransactions = function() {
        const deferred = $q.defer();
        const allTransactions = [
          {transactionId: 'T001', cardId: 'C001', amount: 5000, date: new Date('2024-01-10'), merchant: 'Restaurant ABC', transactionType: 'debit'},
          {transactionId: 'T002', cardId: 'C001', amount: 3000, date: new Date('2024-01-15'), merchant: 'Petrol Pump XYZ', transactionType: 'debit'},
          {transactionId: 'T003', cardId: 'C002', amount: 2000, date: new Date('2024-01-20'), merchant: 'Mall Store', transactionType: 'debit'},
          {transactionId: 'T004', cardId: 'C003', amount: 1500, date: new Date('2024-01-25'), merchant: 'Movie Theatre', transactionType: 'debit'},
          {transactionId: 'T005', cardId: 'C001', amount: 4000, date: new Date('2023-12-10'), merchant: 'Flight Booking', transactionType: 'debit'},
          {transactionId: 'T006', cardId: 'C002', amount: 1000, date: new Date('2023-12-15'), merchant: 'Electricity Bill', transactionType: 'debit'},
          {transactionId: 'T007', cardId: 'C003', amount: 2500, date: new Date('2024-01-05'), merchant: 'Hospital Clinic', transactionType: 'debit'},
          {transactionId: 'T008', cardId: 'C001', amount: 3500, date: new Date('2024-01-12'), merchant: 'University Fees', transactionType: 'debit'}
        ];
        setTimeout(function() {
          deferred.resolve(allTransactions);
        }, 100);
        return deferred.promise;
      };
    }]);
})();
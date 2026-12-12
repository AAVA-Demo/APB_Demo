(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dataRepositoryService', ['$http', '$q', function($http, $q) {
      this.fetchCards = function() {
        const deferred = $q.defer();
        const mockCards = [
          {
            cardId: 'C001',
            cardName: 'Platinum Card',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 500000,
            availableCredit: 350000,
            outstandingAmount: 150000,
            dueDate: new Date('2024-02-15')
          },
          {
            cardId: 'C002',
            cardName: 'Gold Card',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            creditLimit: 300000,
            availableCredit: 200000,
            outstandingAmount: 100000,
            dueDate: new Date('2024-02-20')
          },
          {
            cardId: 'C003',
            cardName: 'Silver Card',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 200000,
            availableCredit: 150000,
            outstandingAmount: 50000,
            dueDate: new Date('2024-02-25')
          }
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 100);
        return deferred.promise;
      };
      
      this.fetchTransactions = function(startDate, endDate) {
        const deferred = $q.defer();
        const mockTransactions = [
          {transactionId: 'T001', cardId: 'C001', amount: 5000, date: new Date('2024-01-10'), transactionType: 'debit'},
          {transactionId: 'T002', cardId: 'C001', amount: 3000, date: new Date('2024-01-15'), transactionType: 'debit'},
          {transactionId: 'T003', cardId: 'C002', amount: 2000, date: new Date('2024-01-20'), transactionType: 'debit'},
          {transactionId: 'T004', cardId: 'C003', amount: 1500, date: new Date('2024-01-25'), transactionType: 'debit'}
        ];
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 100);
        return deferred.promise;
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp').service('MockDataService', [function() {
    var self = this;
    self.creditCards = [
      {
        cardId: 'CC001',
        cardNumber: '**** **** **** 1234',
        cardType: 'Visa',
        cardName: 'Visa Platinum',
        creditLimit: 50000,
        currentBalance: 15000,
        availableCredit: 35000,
        outstandingAmount: 15000,
        status: 'Active',
        expiryDate: '12/25'
      },
      {
        cardId: 'CC002',
        cardNumber: '**** **** **** 5678',
        cardType: 'MasterCard',
        cardName: 'MasterCard Gold',
        creditLimit: 75000,
        currentBalance: 25000,
        availableCredit: 50000,
        outstandingAmount: 25000,
        status: 'Active',
        expiryDate: '06/26'
      },
      {
        cardId: 'CC003',
        cardNumber: '**** **** **** 9012',
        cardType: 'Amex',
        cardName: 'American Express',
        creditLimit: 100000,
        currentBalance: 30000,
        availableCredit: 70000,
        outstandingAmount: 30000,
        status: 'Active',
        expiryDate: '09/27'
      }
    ];
    self.transactions = [
      { transactionId: 'T001', cardId: 'CC001', amount: 2500, category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant', merchantName: 'The Gourmet Place' },
      { transactionId: 'T002', cardId: 'CC001', amount: 5000, category: 'Shopping', date: new Date('2024-01-18'), description: 'Electronics', merchantName: 'Tech Store' },
      { transactionId: 'T003', cardId: 'CC001', amount: 1500, category: 'Fuel', date: new Date('2024-01-20'), description: 'Gas Station', merchantName: 'Shell' },
      { transactionId: 'T004', cardId: 'CC002', amount: 8000, category: 'Travel', date: new Date('2024-01-10'), description: 'Flight Booking', merchantName: 'Airlines' },
      { transactionId: 'T005', cardId: 'CC002', amount: 3000, category: 'Entertainment', date: new Date('2024-01-12'), description: 'Movie & Dinner', merchantName: 'Cinema Complex' },
      { transactionId: 'T006', cardId: 'CC002', amount: 2000, category: 'Utilities', date: new Date('2024-01-25'), description: 'Electricity Bill', merchantName: 'Power Company' },
      { transactionId: 'T007', cardId: 'CC003', amount: 12000, category: 'Healthcare', date: new Date('2024-01-08'), description: 'Medical Checkup', merchantName: 'City Hospital' },
      { transactionId: 'T008', cardId: 'CC003', amount: 6000, category: 'Education', date: new Date('2024-01-14'), description: 'Course Fee', merchantName: 'Learning Academy' },
      { transactionId: 'T009', cardId: 'CC001', amount: 1200, category: 'Food & Dining', date: new Date('2024-02-05'), description: 'Cafe', merchantName: 'Coffee House' },
      { transactionId: 'T010', cardId: 'CC002', amount: 4500, category: 'Shopping', date: new Date('2024-02-08'), description: 'Clothing', merchantName: 'Fashion Store' },
      { transactionId: 'T011', cardId: 'CC003', amount: 3500, category: 'Miscellaneous', date: new Date('2024-02-10'), description: 'General', merchantName: 'Various' },
      { transactionId: 'T012', cardId: 'CC001', amount: 2800, category: 'Fuel', date: new Date('2024-02-12'), description: 'Gas', merchantName: 'BP' },
      { transactionId: 'T013', cardId: 'CC002', amount: 7000, category: 'Travel', date: new Date('2024-02-15'), description: 'Hotel', merchantName: 'Grand Hotel' },
      { transactionId: 'T014', cardId: 'CC003', amount: 1800, category: 'Entertainment', date: new Date('2024-02-18'), description: 'Concert', merchantName: 'Music Arena' },
      { transactionId: 'T015', cardId: 'CC001', amount: 2200, category: 'Utilities', date: new Date('2024-02-20'), description: 'Internet', merchantName: 'ISP Provider' }
    ];
    self.getCreditCards = function(userId) {
      return angular.copy(self.creditCards);
    };
    self.getTransactions = function(userId, cardId) {
      var filtered = self.transactions;
      if (cardId) {
        filtered = self.transactions.filter(function(t) { return t.cardId === cardId; });
      }
      return angular.copy(filtered);
    };
  }]);
})();
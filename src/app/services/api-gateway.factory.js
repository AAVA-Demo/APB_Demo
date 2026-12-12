(function() {
  'use strict';
  angular.module('creditCardApp').factory('ApiGatewayFactory', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
    const factory = {};
    factory.get = (endpoint) => {
      const deferred = $q.defer();
      const token = AuthService.getToken();
      $http({
        method: 'GET',
        url: API_CONFIG.baseUrl + endpoint,
        headers: { 'Authorization': 'Bearer ' + token }
      }).then(
        response => deferred.resolve(response.data),
        error => {
          console.error('API Error:', error);
          deferred.resolve(factory.getMockData(endpoint));
        }
      );
      return deferred.promise;
    };
    factory.getMockData = (endpoint) => {
      if (endpoint.includes('/cards/summary') || endpoint.includes('/cards')) {
        return [
          { cardId: 'card_001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, issuer: 'Chase Bank', expiryDate: '12/25', status: 'Active' },
          { cardId: 'card_002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 4200, issuer: 'Citi Bank', expiryDate: '08/26', status: 'Active' },
          { cardId: 'card_003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 12000, issuer: 'American Express', expiryDate: '03/27', status: 'Active' },
          { cardId: 'card_004', cardNumber: '**** **** **** 3456', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 40000, availableCredit: 32000, outstandingAmount: 8000, monthlySpend: 5500, issuer: 'Wells Fargo', expiryDate: '06/25', status: 'Active' },
          { cardId: 'card_005', cardNumber: '**** **** **** 7890', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 25000, availableCredit: 18000, outstandingAmount: 7000, monthlySpend: 3800, issuer: 'Bank of America', expiryDate: '11/26', status: 'Active' }
        ];
      } else if (endpoint.includes('/transactions')) {
        return [
          { id: 'txn_001', cardId: 'card_001', amount: 1250, category: 'Food & Dining', date: '2024-01-15', description: 'Restaurant', merchant: 'Olive Garden' },
          { id: 'txn_002', cardId: 'card_001', amount: 850, category: 'Fuel', date: '2024-01-16', description: 'Gas Station', merchant: 'Shell' },
          { id: 'txn_003', cardId: 'card_002', amount: 3200, category: 'Shopping', date: '2024-01-17', description: 'Electronics', merchant: 'Best Buy' },
          { id: 'txn_004', cardId: 'card_003', amount: 5500, category: 'Travel', date: '2024-01-18', description: 'Flight Booking', merchant: 'Delta Airlines' },
          { id: 'txn_005', cardId: 'card_001', amount: 450, category: 'Entertainment', date: '2024-01-19', description: 'Movie Tickets', merchant: 'AMC Theatres' },
          { id: 'txn_006', cardId: 'card_004', amount: 1200, category: 'Utilities', date: '2024-01-20', description: 'Electric Bill', merchant: 'City Power' },
          { id: 'txn_007', cardId: 'card_002', amount: 2800, category: 'Healthcare', date: '2024-01-21', description: 'Medical Consultation', merchant: 'City Hospital' },
          { id: 'txn_008', cardId: 'card_005', amount: 1500, category: 'Education', date: '2024-01-22', description: 'Course Fee', merchant: 'Udemy' },
          { id: 'txn_009', cardId: 'card_003', amount: 950, category: 'Miscellaneous', date: '2024-01-23', description: 'Subscription', merchant: 'Amazon Prime' },
          { id: 'txn_010', cardId: 'card_001', amount: 2100, category: 'Food & Dining', date: '2024-01-24', description: 'Grocery Shopping', merchant: 'Whole Foods' },
          { id: 'txn_011', cardId: 'card_004', amount: 650, category: 'Fuel', date: '2024-01-25', description: 'Gas Station', merchant: 'Chevron' },
          { id: 'txn_012', cardId: 'card_002', amount: 4500, category: 'Shopping', date: '2024-01-26', description: 'Clothing', merchant: 'Nordstrom' },
          { id: 'txn_013', cardId: 'card_005', amount: 3200, category: 'Travel', date: '2024-01-27', description: 'Hotel Booking', merchant: 'Marriott' },
          { id: 'txn_014', cardId: 'card_003', amount: 850, category: 'Entertainment', date: '2024-01-28', description: 'Concert Tickets', merchant: 'Ticketmaster' },
          { id: 'txn_015', cardId: 'card_001', amount: 980, category: 'Utilities', date: '2024-01-29', description: 'Internet Bill', merchant: 'Comcast' },
          { id: 'txn_016', cardId: 'card_004', amount: 1800, category: 'Healthcare', date: '2024-01-30', description: 'Pharmacy', merchant: 'CVS' },
          { id: 'txn_017', cardId: 'card_002', amount: 2200, category: 'Education', date: '2024-01-31', description: 'Books', merchant: 'Barnes & Noble' },
          { id: 'txn_018', cardId: 'card_005', amount: 750, category: 'Miscellaneous', date: '2024-02-01', description: 'Pet Supplies', merchant: 'PetSmart' },
          { id: 'txn_019', cardId: 'card_003', amount: 1650, category: 'Food & Dining', date: '2024-02-02', description: 'Fine Dining', merchant: 'The Capital Grille' },
          { id: 'txn_020', cardId: 'card_001', amount: 920, category: 'Fuel', date: '2024-02-03', description: 'Gas Station', merchant: 'BP' }
        ];
      }
      return [];
    };
    return factory;
  }]);
})();
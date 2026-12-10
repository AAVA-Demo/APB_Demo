/*
Test Documentation:
- Test Name: CreditCardService - getAllCards - returns all credit cards
- Purpose: Validates retrieval of all credit cards
- Scenario: Given credit cards exist, when getAllCards is called, then returns promise resolving to all cards
- Expected Result: Promise resolves with array of 3 credit cards

- Test Name: CreditCardService - getAllCards - returns cards with correct structure
- Purpose: Validates card data structure
- Scenario: Given credit cards exist, when getAllCards is called, then each card contains required fields
- Expected Result: Each card has cardId, cardName, cardType, last4Digits, creditLimit, availableCredit, outstandingAmount, monthlySpend

- Test Name: CreditCardService - getCardDetails - returns specific card by ID
- Purpose: Validates retrieval of single card by cardId
- Scenario: Given valid cardId, when getCardDetails is called, then returns promise resolving to matching card
- Expected Result: Promise resolves with matching card object

- Test Name: CreditCardService - getCardDetails - rejects for invalid card ID
- Purpose: Validates error handling for non-existent card
- Scenario: Given invalid cardId, when getCardDetails is called, then returns rejected promise
- Expected Result: Promise rejects with 'Card not found' message

- Test Name: CreditCardService - getCardDetails - returns correct card details
- Purpose: Validates accuracy of returned card data
- Scenario: Given cardId 'CC001', when getCardDetails is called, then returns Platinum Rewards card with correct details
- Expected Result: Returns card with cardName 'Platinum Rewards' and last4Digits '4532'

Coverage Report:
- Functions tested: getAllCards, getCardDetails
- Scenarios covered: successful retrieval, card not found, data structure validation
- Uncovered scenarios: network errors, concurrent requests (would require real HTTP implementation)
*/

describe('CreditCardService', function() {
  'use strict';
  
  beforeEach(module('creditCardApp'));
  
  var CreditCardService, $rootScope;
  
  beforeEach(inject(function(_CreditCardService_, _$rootScope_) {
    CreditCardService = _CreditCardService_;
    $rootScope = _$rootScope_;
  }));
  
  describe('getAllCards', function() {
    it('should return all credit cards', function(done) {
      CreditCardService.getAllCards().then(function(cards) {
        expect(cards).toBeDefined();
        expect(cards.length).toBe(3);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return cards with correct structure', function(done) {
      CreditCardService.getAllCards().then(function(cards) {
        var card = cards[0];
        expect(card.cardId).toBeDefined();
        expect(card.cardName).toBeDefined();
        expect(card.cardType).toBeDefined();
        expect(card.last4Digits).toBeDefined();
        expect(card.creditLimit).toBeDefined();
        expect(card.availableCredit).toBeDefined();
        expect(card.outstandingAmount).toBeDefined();
        expect(card.monthlySpend).toBeDefined();
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return cards with expected data', function(done) {
      CreditCardService.getAllCards().then(function(cards) {
        var platinumCard = cards.find(function(c) { return c.cardId === 'CC001'; });
        expect(platinumCard.cardName).toBe('Platinum Rewards');
        expect(platinumCard.last4Digits).toBe('4532');
        expect(platinumCard.creditLimit).toBe(50000);
        done();
      });
      $rootScope.$digest();
    });
  });
  
  describe('getCardDetails', function() {
    it('should return specific card by ID', function(done) {
      CreditCardService.getCardDetails('CC002').then(function(card) {
        expect(card).toBeDefined();
        expect(card.cardId).toBe('CC002');
        expect(card.cardName).toBe('Gold Cashback');
        done();
      });
      $rootScope.$digest();
    });
    
    it('should reject promise for invalid card ID', function(done) {
      CreditCardService.getCardDetails('INVALID').then(function() {
        fail('Should have rejected');
      }).catch(function(error) {
        expect(error).toBe('Card not found');
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return correct card details for CC001', function(done) {
      CreditCardService.getCardDetails('CC001').then(function(card) {
        expect(card.cardName).toBe('Platinum Rewards');
        expect(card.last4Digits).toBe('4532');
        expect(card.creditLimit).toBe(50000);
        expect(card.availableCredit).toBe(35000);
        expect(card.outstandingAmount).toBe(15000);
        expect(card.monthlySpend).toBe(12000);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return correct card details for CC003', function(done) {
      CreditCardService.getCardDetails('CC003').then(function(card) {
        expect(card.cardName).toBe('Travel Elite');
        expect(card.last4Digits).toBe('2341');
        expect(card.creditLimit).toBe(75000);
        done();
      });
      $rootScope.$digest();
    });
  });
});
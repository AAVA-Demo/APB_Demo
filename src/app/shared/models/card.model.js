(function() {
  'use strict';
  window.Card = class Card {
    constructor(data) {
      this.cardId = data.cardId;
      this.cardNumber = data.cardNumber;
      this.cardType = data.cardType;
      this.cardName = data.cardName;
      this.creditLimit = data.creditLimit;
      this.currentBalance = data.currentBalance;
      this.availableCredit = data.availableCredit;
      this.monthlySpend = data.monthlySpend || 0;
      this.utilizationRate = this.calculateUtilization();
    }
    calculateUtilization() {
      return this.creditLimit > 0 ? ((this.currentBalance / this.creditLimit) * 100).toFixed(2) : 0;
    }
  };
  window.UserCardCollection = class UserCardCollection {
    constructor(cards) {
      this.cards = cards.map(c => new Card(c));
      this.selectedCardId = null;
      this.totalCards = this.cards.length;
    }
  };
})();
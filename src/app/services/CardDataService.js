(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['CardApiService','CardSecurityFactory','$q',function(CardApiService,CardSecurityFactory,$q){
this.getCardsDetails=function(cardIds){
return CardApiService.post('/cards/batch',{cardIds:cardIds}).then(function(cards){
return cards.map(function(card){
card.cardNumber=CardSecurityFactory.maskCardNumber(card.cardNumber);
return card;
});
}).catch(function(){
const mockCards=[{cardId:'card1',userId:'user123',cardNumber:'4532123456781234',cardHolderName:'John Doe',cardType:'Visa',issuerBank:'Chase',creditLimit:20000,currentBalance:5000,availableCredit:15000,utilizationPercentage:25,lastTransactionDate:new Date(),status:'Active'},{cardId:'card2',userId:'user123',cardNumber:'5425123456789012',cardHolderName:'John Doe',cardType:'MasterCard',issuerBank:'Citi',creditLimit:30000,currentBalance:7543.67,availableCredit:22456.33,utilizationPercentage:25.15,lastTransactionDate:new Date(),status:'Active'},{cardId:'card3',userId:'user123',cardNumber:'378212345678901',cardHolderName:'John Doe',cardType:'Amex',issuerBank:'Amex',creditLimit:15000,currentBalance:3200,availableCredit:11800,utilizationPercentage:21.33,lastTransactionDate:new Date(),status:'Active'}];
return mockCards.map(function(card){
card.cardNumber=CardSecurityFactory.maskCardNumber(card.cardNumber);
return card;
});
});
};
this.getSpendAnalysis=function(cardId){
return CardApiService.get('/cards/'+cardId+'/analysis').catch(function(){
return{cardId:cardId,monthlySpend:4523.45,categoryBreakdown:[{category:'Food & Dining',amount:1200.50},{category:'Fuel',amount:850.00},{category:'Shopping',amount:1500.95},{category:'Travel',amount:972.00}],transactionCount:45,averageTransactionAmount:100.52};
});
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataFactory',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('creditCardCache');
var baseUrl='/api/cards';
var mockCards=[
{cardId:'C001',cardNumber:'****1234',cardHolderName:'John Doe',cardType:'Visa',issuer:'Bank A',creditLimit:5000,currentBalance:1200,availableBalance:3800,status:'Active',expiryDate:'12/25',lastTransactionDate:new Date()},
{cardId:'C002',cardNumber:'****5678',cardHolderName:'John Doe',cardType:'MasterCard',issuer:'Bank B',creditLimit:3000,currentBalance:800,availableBalance:2200,status:'Active',expiryDate:'06/24',lastTransactionDate:new Date()},
{cardId:'C003',cardNumber:'****9012',cardHolderName:'John Doe',cardType:'Amex',issuer:'Bank C',creditLimit:2000,currentBalance:500,availableBalance:1500,status:'Active',expiryDate:'03/26',lastTransactionDate:new Date()}
];
return{
getAllCards:function(){
var cached=cache.get('allCards');
if(cached){
return $q.resolve(cached);
}
return $q.resolve(mockCards).then(function(data){
cache.put('allCards',data);
return data;
});
},
getCardDetails:function(cardId){
var card=mockCards.find(function(c){return c.cardId===cardId;});
return card?$q.resolve(card):$q.reject('Card not found');
},
getCardSummaries:function(){
var summaries=mockCards.map(function(c){
return{cardId:c.cardId,creditLimit:c.creditLimit,currentBalance:c.currentBalance,availableBalance:c.availableBalance};
});
return $q.resolve(summaries);
},
getCardSpendAnalysis:function(cardId){
var analysis={cardId:cardId,monthlySpend:Math.floor(Math.random()*1000)+500,categoryBreakdown:{'Food & Dining':200,'Fuel':150,'Shopping':300},topMerchants:[{merchant:'Store A',amount:150},{merchant:'Store B',amount:100}]};
return $q.resolve(analysis);
}
};
}]);
})();
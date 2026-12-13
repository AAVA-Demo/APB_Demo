(function(){
'use strict';
angular.module('creditCardApp').service('creditCardService',['$http','$q','authService',function($http,$q,authService){
const API_BASE='/api/creditcards';
let cachedCards=null;
this.getAllCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return $http.get(API_BASE).then(function(response){
cachedCards=response.data;
return cachedCards;
}).catch(function(error){
const mockData=[
{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',bankName:'Chase Bank',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,monthlySpend:1200,lastUpdated:new Date()},
{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'Mastercard',bankName:'Citi Bank',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1800,lastUpdated:new Date()},
{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',bankName:'American Express',creditLimit:20000,availableCredit:18000,outstandingAmount:2000,monthlySpend:950,lastUpdated:new Date()}
];
cachedCards=mockData;
return mockData;
});
};
this.getCardById=function(cardId){
return this.getAllCards().then(function(cards){
return cards.find(function(card){return card.cardId===cardId;});
});
};
this.clearCache=function(){
cachedCards=null;
};
}]);
})();
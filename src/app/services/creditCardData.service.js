(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var apiBase='/api';
function fetchAllCards(){
var deferred=$q.defer();
var mockData=[
{cardId:'c1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,currentBalance:12000,issuer:'HDFC',expiryDate:'12/25',status:'Active'},
{cardId:'c2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,currentBalance:8000,issuer:'ICICI',expiryDate:'06/26',status:'Active'},
{cardId:'c3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:70000,currentBalance:15000,issuer:'Amex',expiryDate:'09/27',status:'Active'}
];
mockData.forEach(function(card){
card.availableCredit=card.creditLimit-card.currentBalance;
card.utilizationRate=((card.currentBalance/card.creditLimit)*100).toFixed(2);
card.monthlySpend=Math.floor(Math.random()*5000)+2000;
});
deferred.resolve(mockData);
return deferred.promise;
}
function fetchCardById(cardId){
return fetchAllCards().then(function(cards){
return cards.find(function(c){return c.cardId===cardId;});
});
}
return{fetchAllCards:fetchAllCards,fetchCardById:fetchCardById};
}]);
})();
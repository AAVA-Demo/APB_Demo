(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var service=this;
var mockCards=[
{cardId:'C001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,expiryDate:'12/25',status:'Active'},
{cardId:'C002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,monthlySpend:12000,expiryDate:'06/26',status:'Active'},
{cardId:'C003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:100000,availableCredit:80000,outstandingAmount:20000,monthlySpend:15000,expiryDate:'03/27',status:'Active'}
];
service.getAllCards=function(){
var deferred=$q.defer();
var token=AuthFactory.getSessionToken();
var requests=mockCards.map(function(card){
var cardDeferred=$q.defer();
setTimeout(function(){
cardDeferred.resolve(card);
},Math.random()*500);
return cardDeferred.promise;
});
$q.all(requests).then(function(cards){
var portfolio={
userId:'user123',
cards:cards,
totalCreditLimit:cards.reduce(function(sum,c){return sum+c.creditLimit;},0),
totalAvailableCredit:cards.reduce(function(sum,c){return sum+c.availableCredit;},0),
totalOutstanding:cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0),
totalMonthlySpend:cards.reduce(function(sum,c){return sum+c.monthlySpend;},0)
};
deferred.resolve(portfolio);
});
return deferred.promise;
};
}]);
})();
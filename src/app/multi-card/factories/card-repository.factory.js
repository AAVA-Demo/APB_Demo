(function(){
'use strict';
angular.module('multiCard.module').factory('CardRepositoryFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var API_BASE='/api';
var factory={};
factory.fetchAllCards=function(userId){
var mockCards=[
{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,monthlySpend:12000,issuer:'HDFC Bank'},
{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:30000,availableCredit:28000,outstandingBalance:2000,monthlySpend:8000,issuer:'ICICI Bank'},
{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,monthlySpend:25000,issuer:'American Express'}
];
return $q.resolve(mockCards);
};
return factory;
}]);
})();
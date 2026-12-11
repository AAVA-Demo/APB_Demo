(function(){
'use strict';
angular.module('dashboard.module').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var API_BASE='/api';
var factory={};
factory.getAllCards=function(userId){
var mockCards=[
{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000},
{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:28000,outstandingAmount:2000},
{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingAmount:20000}
];
return $q.resolve(mockCards);
};
return factory;
}]);
})();
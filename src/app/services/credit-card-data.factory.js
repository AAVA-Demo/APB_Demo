(function(){
'use strict';
angular.module('creditCardApp')
.factory('CreditCardDataFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.fetchAllCards=function(userId){
var deferred=$q.defer();
var mockCards=[
{cardId:'card1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500,lastUpdated:new Date()},
{cardId:'card2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,currentMonthSpend:4200,lastUpdated:new Date()},
{cardId:'card3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Rewards',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,currentMonthSpend:12000,lastUpdated:new Date()}
];
deferred.resolve(mockCards);
return deferred.promise;
};
factory.fetchCardById=function(cardId){
var deferred=$q.defer();
var mockCard={cardId:cardId,cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentMonthSpend:8500,lastUpdated:new Date()};
deferred.resolve(mockCard);
return deferred.promise;
};
return factory;
}]);
})();
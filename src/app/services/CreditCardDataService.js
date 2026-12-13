(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['DataRepositoryFactory','$q',function(DataRepositoryFactory,$q){
this.getAllCards=function(){
return DataRepositoryFactory.fetchCards().then(cards=>{
if(!cards||!Array.isArray(cards)){
const mockCards=[{cardId:'1',cardName:'Visa Platinum',cardType:'Visa',maskedNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500},{cardId:'2',cardName:'MasterCard Gold',cardType:'MasterCard',maskedNumber:'**** **** **** 5678',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200},{cardId:'3',cardName:'Amex Blue',cardType:'Amex',maskedNumber:'**** ****** *9012',creditLimit:40000,availableCredit:30000,outstandingAmount:10000,monthlySpend:5300}];
return mockCards;
}
return cards;}).catch(()=>{
const mockCards=[{cardId:'1',cardName:'Visa Platinum',cardType:'Visa',maskedNumber:'**** **** **** 1234',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500},{cardId:'2',cardName:'MasterCard Gold',cardType:'MasterCard',maskedNumber:'**** **** **** 5678',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200},{cardId:'3',cardName:'Amex Blue',cardType:'Amex',maskedNumber:'**** ****** *9012',creditLimit:40000,availableCredit:30000,outstandingAmount:10000,monthlySpend:5300}];
return $q.resolve(mockCards);});
};
}]);
CreditCardDataService.$inject=['DataRepositoryFactory','$q'];
})();
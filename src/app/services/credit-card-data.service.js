(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q',function($http,$q){
const API_BASE='/api/cards';
const cache={};
this.fetchAllCards=function(userId){
if(cache.cards)return $q.resolve(cache.cards);
return $http.get(API_BASE+'?userId='+userId).then(res=>{cache.cards=res.data;return res.data;});
};
this.fetchCardDetails=function(cardId){
return $http.get(API_BASE+'/'+cardId).then(res=>res.data);
};
this.getUserCards=function(userId){
return this.fetchAllCards(userId);
};
this.getAllCards=function(userId){
return this.fetchAllCards(userId);
};
this.fetchCards=function(){
const mockCards=[{cardId:'1',cardNumber:'****1234',cardType:'Visa',creditLimit:10000,currentBalance:3000,availableCredit:7000,outstandingAmount:3000,isActive:true,cardHolderName:'John Doe',expiryDate:'12/25',cardStatus:'Active'},{cardId:'2',cardNumber:'****5678',cardType:'MasterCard',creditLimit:15000,currentBalance:5000,availableCredit:10000,outstandingAmount:5000,isActive:true,cardHolderName:'John Doe',expiryDate:'06/26',cardStatus:'Active'},{cardId:'3',cardNumber:'****9012',cardType:'Amex',creditLimit:20000,currentBalance:8000,availableCredit:12000,outstandingAmount:8000,isActive:true,cardHolderName:'John Doe',expiryDate:'03/27',cardStatus:'Active'}];
return $q.resolve(mockCards);
};
}]);
})();
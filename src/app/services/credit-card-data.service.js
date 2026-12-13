(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['$http','$q','API_CONFIG',CreditCardDataService]);
function CreditCardDataService($http,$q,API_CONFIG){
var vm=this;
vm.getCards=getCards;
function getCards(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/cards').then(function(response){
deferred.resolve(response.data);
},function(error){
var mockCards=[{cardId:'c1',cardNumber:'4532123456789012',cardType:'Visa',cardHolderName:'John Doe',creditLimit:20000,availableBalance:15000,outstandingAmount:5000,expiryDate:'12/25',isActive:true},{cardId:'c2',cardNumber:'5425233430109903',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:15000,availableBalance:10432.11,outstandingAmount:4567.89,expiryDate:'06/26',isActive:true},{cardId:'c3',cardNumber:'378282246310005',cardType:'Amex',cardHolderName:'John Doe',creditLimit:15000,availableBalance:10000,outstandingAmount:5000,expiryDate:'09/24',isActive:true}];
deferred.resolve(mockCards);
});
return deferred.promise;
}
}
})();
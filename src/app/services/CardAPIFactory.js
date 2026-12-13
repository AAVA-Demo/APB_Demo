(function(){
'use strict';
angular.module('creditCardApp.shared').factory('CardAPIFactory',CardAPIFactory);
CardAPIFactory.$inject=['$http','$q'];
function CardAPIFactory($http,$q){
var baseUrl='/api/cards';
return{
getCardDetails:getCardDetails
};
function getCardDetails(cardId){
var deferred=$q.defer();
var mockCards={CC001:{cardId:'CC001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingAmount:15000},CC002:{cardId:'CC002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:75000,availableCredit:60000,outstandingAmount:15000},CC003:{cardId:'CC003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:100000,availableCredit:85000,outstandingAmount:15000}};
deferred.resolve(mockCards[cardId]||null);
return deferred.promise;
}
}
})();
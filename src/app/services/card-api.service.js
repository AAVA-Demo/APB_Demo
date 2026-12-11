(function(){
'use strict';
angular.module('creditCardApp').service('CardApiService',['$http','$q','EncryptionService',function($http,$q,EncryptionService){
var mockCards=[{cardId:'CC001',cardNumber:'4532123456781234',cardHolderName:'John Doe',expiryDate:'12/25',cardType:'Visa',creditLimit:50000,currentBalance:12000,availableCredit:38000,lastUpdated:new Date()},{cardId:'CC002',cardNumber:'5412345678905678',cardHolderName:'Jane Smith',expiryDate:'06/26',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,lastUpdated:new Date()},{cardId:'CC003',cardNumber:'378234567890123',cardHolderName:'Bob Johnson',expiryDate:'09/24',cardType:'Amex',creditLimit:40000,currentBalance:15000,availableCredit:25000,lastUpdated:new Date()}];
this.fetchCards=function(){
var deferred=$q.defer();
setTimeout(function(){
var encrypted=mockCards.map(function(card){
var c=angular.copy(card);
c.cardNumber=EncryptionService.encrypt(c.cardNumber);
return c;
});
deferred.resolve(encrypted);
},300);
return deferred.promise;
};
}]);
})();
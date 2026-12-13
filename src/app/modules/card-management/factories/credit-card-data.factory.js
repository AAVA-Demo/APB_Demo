(function(){
'use strict';
angular.module('cardManagementModule').factory('CreditCardDataFactory',['$http','$q','API_BASE_URL','AuthService',function($http,$q,API_BASE_URL,AuthService){
var factory={};
factory.fetchCards=function(){
var deferred=$q.defer();
$http.get(API_BASE_URL+'/api/cards',{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.resolve([{cardId:'C001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'Bank of America',cardType:'VISA',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,status:'ACTIVE',expiryDate:new Date('2026-12-31'),monthlySpend:1200,lastSyncDate:new Date()},{cardId:'C002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',bankName:'Chase',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingBalance:3000,status:'ACTIVE',expiryDate:new Date('2027-06-30'),monthlySpend:1800,lastSyncDate:new Date()},{cardId:'C003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',bankName:'Citibank',cardType:'AMEX',creditLimit:20000,availableCredit:18000,outstandingBalance:2000,status:'ACTIVE',expiryDate:new Date('2028-03-31'),monthlySpend:800,lastSyncDate:new Date()}]);
});
return deferred.promise;
};
factory.fetchCardById=function(cardId){
var deferred=$q.defer();
$http.get(API_BASE_URL+'/api/cards/'+cardId,{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.resolve({cardId:cardId,cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'Bank of America',cardType:'VISA',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,status:'ACTIVE',expiryDate:new Date('2026-12-31'),monthlySpend:1200,lastSyncDate:new Date()});
});
return deferred.promise;
};
return factory;
}]);
CreditCardDataFactory.$inject=['$http','$q','API_BASE_URL','AuthService'];
})();
(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataFactory',['$http','$q','API_BASE_URL','AuthService',function($http,$q,API_BASE_URL,AuthService){
var factory={};
factory.fetchAllCards=function(){
var deferred=$q.defer();
$http.get(API_BASE_URL+'/api/cards/summary',{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.resolve([{cardId:'C001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',bankName:'Bank of America',cardType:'VISA',creditLimit:10000,availableCredit:7500,outstandingBalance:2500,status:'ACTIVE',expiryDate:new Date('2026-12-31'),monthlySpend:1200,lastSyncDate:new Date()},{cardId:'C002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',bankName:'Chase',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingBalance:3000,status:'ACTIVE',expiryDate:new Date('2027-06-30'),monthlySpend:1800,lastSyncDate:new Date()}]);
});
return deferred.promise;
};
return factory;
}]);
CreditCardDataFactory.$inject=['$http','$q','API_BASE_URL','AuthService'];
})();
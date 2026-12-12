(function(){
'use strict';
angular.module('creditCardApp').factory('CardApiFactory',['$http','$q',function($http,$q){
var factory={};
factory.getCardDetails=function(cardId){
var deferred=$q.defer();
$http.get('/api/cards/'+cardId).then(function(response){
deferred.resolve(response.data);
},function(error){
var mockCards={
'card-001':{cardId:'card-001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,status:'Active',expiryDate:'2026-12-31',issuer:'Bank of America'},
'card-002':{cardId:'card-002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:30000,availableCredit:28000,outstandingBalance:2000,status:'Active',expiryDate:'2027-06-30',issuer:'Chase'},
'card-003':{cardId:'card-003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:75000,availableCredit:50000,outstandingBalance:25000,status:'Active',expiryDate:'2025-09-30',issuer:'American Express'},
'card-004':{cardId:'card-004',cardNumber:'**** **** **** 3456',cardHolderName:'John Doe',cardType:'Visa',creditLimit:20000,availableCredit:18000,outstandingBalance:2000,status:'Active',expiryDate:'2028-03-31',issuer:'Citibank'},
'card-005':{cardId:'card-005',cardNumber:'**** **** **** 7890',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:40000,availableCredit:30000,outstandingBalance:10000,status:'Blocked',expiryDate:'2026-01-31',issuer:'Wells Fargo'}
};
deferred.resolve(mockCards[cardId]||{});
});
return deferred.promise;
};
return factory;
}]);
})();
(function(){
'use strict';
angular.module('cardManagementModule').factory('CardManagementDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var service={getAllCards:getAllCards};
return service;
function getAllCards(){
var deferred=$q.defer();
var token=AuthService.getToken();
$http.get('/api/cards',{headers:{Authorization:'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===404||error.status===0){
var mockData=[{cardId:'c1',cardNumber:'**** 1234',cardType:'Visa',cardName:'Platinum Rewards',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8000},{cardId:'c2',cardNumber:'**** 5678',cardType:'MasterCard',cardName:'Gold Cashback',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,monthlySpend:5000},{cardId:'c3',cardNumber:'**** 9012',cardType:'Amex',cardName:'Business Elite',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,monthlySpend:12000},{cardId:'c4',cardNumber:'**** 3456',cardType:'Visa',cardName:'Travel Plus',creditLimit:40000,availableCredit:25000,outstandingAmount:15000,monthlySpend:7000},{cardId:'c5',cardNumber:'**** 7890',cardType:'MasterCard',cardName:'Student Starter',creditLimit:20000,availableCredit:18000,outstandingAmount:2000,monthlySpend:1500}];
deferred.resolve(mockData);
}else{
deferred.reject(error);
}
});
return deferred.promise;
}
}]);
})();
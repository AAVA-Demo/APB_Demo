(function(){
'use strict';
angular.module('dashboardModule').factory('CreditCardDataService',['$http','$q','AuthService',function($http,$q,AuthService){
var service={getAllCards:getAllCards};
return service;
function getAllCards(){
var deferred=$q.defer();
var token=AuthService.getToken();
$http.get('/api/cards',{headers:{Authorization:'Bearer '+token}}).then(function(response){
deferred.resolve(response.data);
},function(error){
if(error.status===404||error.status===0){
var mockData=[{cardId:'c1',cardNumber:'**** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8000},{cardId:'c2',cardNumber:'**** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:20000,outstandingAmount:10000,monthlySpend:5000},{cardId:'c3',cardNumber:'**** 9012',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingAmount:20000,monthlySpend:12000}];
deferred.resolve(mockData);
}else{
deferred.reject(error);
}
});
return deferred.promise;
}
}]);
})();
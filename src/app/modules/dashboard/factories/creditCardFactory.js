(function(){
'use strict';
angular.module('dashboard').factory('creditCardFactory',['$http','$q',CreditCardFactory]);
function CreditCardFactory($http,$q){
var factory={};
var cache=null;
factory.fetchAllCards=function(token){
var deferred=$q.defer();
if(cache){
deferred.resolve(cache);
return deferred.promise;
}
$http({method:'GET',url:'/api/creditcards',headers:{'Authorization':'Bearer '+token}}).then(function(response){
cache=response.data;
deferred.resolve(cache);
}).catch(function(err){
if(err.status===-1){
var mockData=[{cardId:'CC001',cardName:'Platinum Rewards',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,dueDate:new Date('2024-02-15')},{cardId:'CC002',cardName:'Travel Elite',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200,dueDate:new Date('2024-02-20')},{cardId:'CC003',cardName:'Cashback Plus',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:20000,availableCredit:18000,outstandingAmount:2000,monthlySpend:1500,dueDate:new Date('2024-02-10')}];
cache=mockData;
deferred.resolve(mockData);
}else{
deferred.reject(err);
}
});
return deferred.promise;
};
return factory;
}
})();
(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q',function($http,$q){
let cache=null;
return{
getAllCards:function(){
if(cache){
return $q.resolve(cache);
}
return $http.get('/api/creditcards').then(function(response){
cache=response.data;
return cache;
}).catch(function(){
const mockData=[{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:50000,currentBalance:12000,availableCredit:38000,outstandingAmount:12000},{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:30000,currentBalance:8000,availableCredit:22000,outstandingAmount:8000},{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:70000,currentBalance:25000,availableCredit:45000,outstandingAmount:25000}];
cache=mockData;
return mockData;
});
}
};
}]);
})();
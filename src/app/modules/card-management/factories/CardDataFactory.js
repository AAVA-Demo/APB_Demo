(function(){
'use strict';
angular.module('cardManagement')
.factory('CardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getCards=function(userId){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cards+'?userId='+userId;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data;
})
.catch(function(error){
console.error('CardDataFactory.getCards error:',error);
if(error.status===-1||error.status===0){
return{
cards:[
{cardId:'c1',cardNumber:'XXXX-XXXX-XXXX-1234',cardType:'Visa',creditLimit:50000,availableCredit:30000,outstandingBalance:20000,status:'Active',expiryDate:'12/25'},
{cardId:'c2',cardNumber:'XXXX-XXXX-XXXX-5678',cardType:'MasterCard',creditLimit:30000,availableCredit:15000,outstandingBalance:15000,status:'Active',expiryDate:'06/26'},
{cardId:'c3',cardNumber:'XXXX-XXXX-XXXX-9012',cardType:'Amex',creditLimit:70000,availableCredit:50000,outstandingBalance:20000,status:'Active',expiryDate:'03/27'}
],
totalCards:3
};
}
return $q.reject(error);
});
};
return factory;
}]);
})();
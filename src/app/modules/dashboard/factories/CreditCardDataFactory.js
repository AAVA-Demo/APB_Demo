(function(){
'use strict';
angular.module('creditCardDashboard')
.factory('CreditCardDataFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getAllCards=function(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cards;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data.cards||[];
})
.catch(function(error){
console.error('CreditCardDataFactory.getAllCards error:',error);
if(error.status===-1||error.status===0){
return[
{cardId:'mock1',cardNumber:'XXXX-XXXX-XXXX-1234',creditLimit:50000,availableCredit:30000,outstandingBalance:20000},
{cardId:'mock2',cardNumber:'XXXX-XXXX-XXXX-5678',creditLimit:30000,availableCredit:15000,outstandingBalance:15000},
{cardId:'mock3',cardNumber:'XXXX-XXXX-XXXX-9012',creditLimit:70000,availableCredit:50000,outstandingBalance:20000}
];
}
return $q.reject(error);
});
};
return factory;
}]);
})();
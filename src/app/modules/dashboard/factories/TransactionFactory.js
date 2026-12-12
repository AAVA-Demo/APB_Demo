(function(){
'use strict';
angular.module('creditCardDashboard')
.factory('TransactionFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getMonthlyTransactions=function(){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.monthlyTransactions;
return $http.get(url,{timeout:API_CONFIG.timeout})
.then(function(response){
return response.data.transactions||[];
})
.catch(function(error){
console.error('TransactionFactory.getMonthlyTransactions error:',error);
if(error.status===-1||error.status===0){
return[
{transactionId:'t1',amount:5000,date:'2024-01-15'},
{transactionId:'t2',amount:3000,date:'2024-01-20'},
{transactionId:'t3',amount:7000,date:'2024-01-25'}
];
}
return $q.reject(error);
});
};
return factory;
}]);
})();
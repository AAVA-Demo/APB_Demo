(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
var vm=this;
var mockSpendingData={
'CC001':{cardId:'CC001',monthlySpend:15000,totalTransactions:45,lastTransactionDate:new Date(),creditUtilization:30},
'CC002':{cardId:'CC002',monthlySpend:2000,totalTransactions:12,lastTransactionDate:new Date(),creditUtilization:6.67},
'CC003':{cardId:'CC003',monthlySpend:5000,totalTransactions:28,lastTransactionDate:new Date(),creditUtilization:25}
};
vm.getCardSpending=function(cardId){
var deferred=$q.defer();
var config={headers:{'Authorization':'Bearer '+AuthService.getToken()},timeout:2000};
var data=mockSpendingData[cardId];
if(data){
setTimeout(function(){
deferred.resolve({data:data});
},400);
}else{
deferred.reject({data:{error:'Spending data not found'}});
}
return deferred.promise;
};
}]);
})();
(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionService',['ApiGatewayService','Transaction','$q',function(ApiGatewayService,Transaction,$q){
var service={};
service.getTransactions=function(filters){
var params=filters||{};
return ApiGatewayService.get('/transactions',params).then(function(data){
var transactions=(data.transactions||[]).map(function(txnData){
return new Transaction(txnData);
});
return transactions;
}).catch(function(error){
console.error('Error fetching transactions:',error);
return $q.reject(error);
});
};
service.getTransactionsByCategory=function(category,dateRange){
var params={category:category};
if(dateRange){
params.startDate=dateRange.startDate;
params.endDate=dateRange.endDate;
}
return service.getTransactions(params);
};
return service;
}]);
})();
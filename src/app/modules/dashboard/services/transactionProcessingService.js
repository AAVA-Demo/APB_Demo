(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionProcessingService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var service={};
service.getMonthlySpend=function(){
return ApiGatewayService.get('/transactions/monthly-spend').then(function(data){
return data||{};
}).catch(function(error){
console.error('Error fetching monthly spend:',error);
return $q.reject(error);
});
};
service.getOutstandingAmounts=function(){
return ApiGatewayService.get('/transactions/outstanding').then(function(data){
return data||{};
}).catch(function(error){
console.error('Error fetching outstanding amounts:',error);
return $q.reject(error);
});
};
return service;
}]);
})();
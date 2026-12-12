(function(){
'use strict';
angular.module('creditCardApp').service('TransactionProcessingService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.getMonthlySpend=function(){
return ApiGatewayService.get('/transactions/monthly');
};
this.getOutstandingAmount=function(){
return ApiGatewayService.get('/transactions/outstanding');
};
}]);
})();
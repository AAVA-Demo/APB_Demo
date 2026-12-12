(function(){
'use strict';
angular.module('creditCardDashboard').service('TransactionService',['ApiGatewayService',function(ApiGatewayService){
this.getMonthlySpend=function(){
return ApiGatewayService.get('/transactions/monthly').then(function(data){
return data.totalSpend||0;
});
};
this.getOutstandingAmount=function(){
return ApiGatewayService.get('/transactions/outstanding').then(function(data){
return data.totalOutstanding||0;
});
};
}]);
})();
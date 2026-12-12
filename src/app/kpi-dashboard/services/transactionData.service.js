(function(){
'use strict';
angular.module('kpiDashboard').service('TransactionDataService',['$http','ApiGatewayService',function($http,ApiGatewayService){
this.getMonthlySpend=function(){
return ApiGatewayService.get('/transactions/monthly').then(function(data){
return data.totalSpend||0;
});
};
}]);
})();
(function(){
'use strict';
angular.module('spendingAnalyticsModule').service('TransactionDataService',['$http','$q','ApiGatewayService',function($http,$q,ApiGatewayService){
this.getTransactions=function(startDate,endDate){
var from=startDate.toISOString().split('T')[0];
var to=endDate.toISOString().split('T')[0];
return ApiGatewayService.get('/transactions?from='+from+'&to='+to);
};
}]);
})();
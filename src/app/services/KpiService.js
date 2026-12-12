(function(){
'use strict';
angular.module('creditCardApp').service('KpiService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.getKpiData=function(userId){
return ApiGatewayService.get('/kpi/aggregate',{userId:userId}).then(function(data){
return data;
}).catch(function(){
return{userId:userId,monthlySpend:12543.67,totalCreditLimit:50000,availableCredit:37456.33,outstandingAmount:12543.67,lastUpdated:new Date()};
});
};
}]);
})();
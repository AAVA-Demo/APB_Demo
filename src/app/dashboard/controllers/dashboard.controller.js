(function(){
'use strict';
angular.module('app.dashboard').controller('DashboardController',['$scope','DashboardService','KPIAggregationFactory','AuthService',function($scope,DashboardService,KPIAggregationFactory,AuthService){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.validateSession().then(function(session){
if(session.valid){
vm.loadKPIData();
}else{
vm.error='Session validation failed';
vm.loading=false;
}
},function(err){
vm.error='Authentication error';
vm.loading=false;
});
};
vm.loadKPIData=function(){
DashboardService.getKPIData().then(function(cardSummaries){
vm.kpis=KPIAggregationFactory.computeKPIs(cardSummaries);
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
});
};
vm.init();
}]);
})();
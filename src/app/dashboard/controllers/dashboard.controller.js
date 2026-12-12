(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$timeout','KPIAggregationService','AuthService',function($scope,$timeout,KPIAggregationService,AuthService){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
AuthService.validateSession().then(function(){
vm.loadKPIs();
},function(error){
vm.error='Authentication failed. Please login.';
vm.loading=false;
});
};
vm.loadKPIs=function(){
vm.loading=true;
KPIAggregationService.getKPIs().then(function(data){
vm.kpiData=data;
vm.loading=false;
vm.scheduleRefresh();
},function(error){
vm.error='Failed to load dashboard data.';
vm.loading=false;
});
};
vm.scheduleRefresh=function(){
$timeout(function(){
vm.loadKPIs();
},300000);
};
vm.init();
}]);
})();
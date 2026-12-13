(function(){
'use strict';
angular.module('dashboardModule')
.controller('DashboardController',['$scope','DashboardService','AuthFactory','$interval',function($scope,DashboardService,AuthFactory,$interval){
var vm=this;
vm.loading=true;
vm.error=null;
vm.dashboardKPI={};
vm.cards=[];
vm.autoRefreshEnabled=false;
var refreshInterval;
vm.init=function(){
AuthFactory.getSession().then(function(session){
vm.userId=session.userId;
vm.userName=session.userName;
return DashboardService.loadDashboardData(vm.userId);
}).then(function(data){
vm.dashboardKPI=data.dashboardKPI;
vm.cards=data.cards;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.refresh=function(){
DashboardService.clearCache();
vm.init();
};
vm.toggleAutoRefresh=function(){
if(vm.autoRefreshEnabled){
refreshInterval=$interval(vm.refresh,300000);
}else{
if(refreshInterval){
$interval.cancel(refreshInterval);
}
}
};
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
vm.init();
}]);
})();
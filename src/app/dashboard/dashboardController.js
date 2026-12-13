(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['KPIService','AuthService','$scope','$interval',function(KPIService,AuthService,$scope,$interval){
const vm=this;
vm.isLoading=true;
vm.error=null;
vm.dashboardData=null;
vm.init=function(){
AuthService.validateSession().then(function(){
vm.loadDashboard();
const refreshInterval=$interval(function(){
vm.refreshDashboard();
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}).catch(function(error){
vm.error='Authentication failed';
vm.isLoading=false;
});
};
vm.loadDashboard=function(){
vm.isLoading=true;
KPIService.getDashboardKPIs().then(function(data){
vm.dashboardData=data;
vm.isLoading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data';
vm.isLoading=false;
});
};
vm.refreshDashboard=function(){
KPIService.refreshKPIs().then(function(data){
vm.dashboardData=data;
}).catch(function(error){
console.error('Refresh failed',error);
});
};
vm.init();
}]);
})();
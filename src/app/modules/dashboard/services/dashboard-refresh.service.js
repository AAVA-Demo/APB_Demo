(function(){
'use strict';
angular.module('dashboardModule').service('DashboardRefreshService',['$interval','$rootScope',function($interval,$rootScope){
var vm=this;
var refreshPromise=null;
vm.scheduleRefresh=function(callback,interval){
if(refreshPromise){
$interval.cancel(refreshPromise);
}
refreshPromise=$interval(function(){
callback();
},interval||30000);
};
vm.cancelRefresh=function(){
if(refreshPromise){
$interval.cancel(refreshPromise);
refreshPromise=null;
}
};
}]);
DashboardRefreshService.$inject=['$interval','$rootScope'];
})();
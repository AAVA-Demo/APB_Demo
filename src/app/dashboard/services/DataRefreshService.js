(function(){
'use strict';
angular.module('creditCardDashboard').service('DataRefreshService',['$interval','CreditCardService','TransactionService','$rootScope',function($interval,CreditCardService,TransactionService,$rootScope){
var vm=this;
var refreshInterval=null;
vm.startAutoRefresh=function(callback){
refreshInterval=$interval(function(){
$rootScope.$broadcast('dataRefresh');
if(callback)callback();
},30000);
};
vm.stopAutoRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();
(function(){
'use strict';
angular.module('creditCard.overview').service('DataRefreshService',DataRefreshService);
DataRefreshService.$inject=['$interval','$rootScope'];
function DataRefreshService($interval,$rootScope){
const vm=this;
let refreshInterval=null;
vm.startAutoRefresh=startAutoRefresh;
vm.stopAutoRefresh=stopAutoRefresh;
function startAutoRefresh(callback,intervalMs){
if(refreshInterval){$interval.cancel(refreshInterval);}
refreshInterval=$interval(()=>{
callback();
$rootScope.$broadcast('dataRefreshed');
},intervalMs||30000);
}
function stopAutoRefresh(){
if(refreshInterval){$interval.cancel(refreshInterval);refreshInterval=null;}
}
}
})();
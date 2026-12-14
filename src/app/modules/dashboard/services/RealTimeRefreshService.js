(function(){
'use strict';
angular.module('creditCardApp')
.service('RealTimeRefreshService',['$interval',function($interval){
let refreshInterval=null;
this.startRefresh=function(callback){
if(refreshInterval)return;
refreshInterval=$interval(()=>{callback();},30000);
};
this.stopRefresh=function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
};
}]);
})();
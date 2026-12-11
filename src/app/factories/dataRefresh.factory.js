(function(){
'use strict';
angular.module('creditCardApp').factory('DataRefreshFactory',['$interval','$rootScope',function($interval,$rootScope){
var refreshInterval=null;
return{
startRefresh:function(callback,intervalMs){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
refreshInterval=$interval(function(){
callback();
$rootScope.$broadcast('dataRefreshed');
},intervalMs||30000);
},
stopRefresh:function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
refreshInterval=null;
}
}
};
}]);
})();